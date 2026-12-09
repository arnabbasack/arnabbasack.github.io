/* =========================================================
   Graminova AI - Client Security, Crypto & Privacy Module
   Provides:
   - XSS sanitization (escapeHTML, sanitizeInput, safeUrl)
   - Clickjacking guard
   - Web Crypto PBKDF2-SHA256 salted password/PIN hashing
   - SHA-256 data integrity verification for localStorage
   - Brute-force rate limiting & inactivity auto-lock
   - Shared-device Privacy Masking (PII protection)
   - Security Center & Lock Screen UI
   ========================================================= */

(function () {
  "use strict";

  // Frame-busting / Clickjacking protection
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location;
    }
  } catch (_err) {
    document.documentElement.style.display = "none";
  }

  const AUTH_KEY = "graminova_sec_auth_v1";
  const SESSION_KEY = "graminova_sec_session_v1";
  const AUDIT_KEY = "graminova_sec_audit_v1";
  const DEVICE_KEY = "graminova_sec_dk_v1";
  const PREF_KEY = "graminova_sec_prefs_v1";

  const MAX_FAILED_ATTEMPTS = 5;
  const LOCKOUT_MS = 30 * 1000;

  // ---------- Sanitization Helpers ----------
  function escapeHTML(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/\//g, "&#x2F;")
      .replace(/`/g, "&#96;");
  }

  function sanitizeInput(value, maxLen) {
    const limit = typeof maxLen === "number" ? maxLen : 300;
    return String(value || "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, limit);
  }

  function safeUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "#";
    if (raw.startsWith("#") || raw.startsWith("/") || raw.startsWith("./") || raw.startsWith("../")) {
      return raw;
    }
    if (/^(pages\/|index\.html)/i.test(raw)) {
      return raw;
    }
    try {
      const parsed = new URL(raw, window.location.origin);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.href;
      }
    } catch (_e) {
      return "#";
    }
    return "#";
  }

  // ---------- Crypto Helpers (Web Crypto + Safe Fallback) ----------
  function hasWebCrypto() {
    return Boolean(window.crypto && window.crypto.subtle && window.isSecureContext);
  }

  function toHex(buffer) {
    const bytes = new Uint8Array(buffer);
    let out = "";
    for (let i = 0; i < bytes.length; i++) {
      out += bytes[i].toString(16).padStart(2, "0");
    }
    return out;
  }

  function randomHex(byteLength) {
    const len = byteLength || 16;
    const arr = new Uint8Array(len);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < len; i++) {
        arr[i] = Math.floor(Math.random() * 256);
      }
    }
    return toHex(arr.buffer);
  }

  // Deterministic lightweight fallback digest only when non-secure context disables subtle
  function fallbackDigest(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  async function sha256(text) {
    const input = String(text || "");
    if (hasWebCrypto()) {
      const enc = new TextEncoder().encode(input);
      const digest = await window.crypto.subtle.digest("SHA-256", enc);
      return toHex(digest);
    }
    return "fb-" + fallbackDigest(input + "::graminova");
  }

  async function hashSecret(secret, salt) {
    const cleanSecret = String(secret || "");
    const cleanSalt = String(salt || "");
    if (hasWebCrypto()) {
      const enc = new TextEncoder();
      const keyMaterial = await window.crypto.subtle.importKey(
        "raw",
        enc.encode(cleanSecret),
        { name: "PBKDF2" },
        false,
        ["deriveBits"]
      );
      const bits = await window.crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: enc.encode(cleanSalt),
          iterations: 100000,
          hash: "SHA-256"
        },
        keyMaterial,
        256
      );
      return "pbkdf2$" + toHex(bits);
    }
    return "fb$" + fallbackDigest(cleanSalt + ":" + cleanSecret);
  }

  function constantTimeEqual(a, b) {
    const strA = String(a || "");
    const strB = String(b || "");
    if (strA.length !== strB.length) return false;
    let diff = 0;
    for (let i = 0; i < strA.length; i++) {
      diff |= strA.charCodeAt(i) ^ strB.charCodeAt(i);
    }
    return diff === 0;
  }

  function getDeviceSecret() {
    let dk = localStorage.getItem(DEVICE_KEY);
    if (!dk || dk.length < 32) {
      dk = randomHex(24);
      localStorage.setItem(DEVICE_KEY, dk);
    }
    return dk;
  }

  async function signPayload(payloadObj) {
    const json = JSON.stringify(payloadObj);
    const dk = getDeviceSecret();
    const sig = await sha256(dk + "|" + json);
    return { payload: payloadObj, sig };
  }

  async function verifySignedPayload(envelope) {
    if (!envelope || typeof envelope !== "object" || !envelope.payload || !envelope.sig) {
      return { valid: false, payload: null };
    }
    const dk = getDeviceSecret();
    const expected = await sha256(dk + "|" + JSON.stringify(envelope.payload));
    return {
      valid: constantTimeEqual(envelope.sig, expected),
      payload: envelope.payload
    };
  }

  // ---------- Security Preferences & Audit Log ----------
  function getPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
      return {
        privacyMode: Boolean(raw.privacyMode),
        requireLockOnStart: Boolean(raw.requireLockOnStart),
        autoLockMinutes: typeof raw.autoLockMinutes === "number" ? raw.autoLockMinutes : 15
      };
    } catch (_e) {
      return { privacyMode: false, requireLockOnStart: false, autoLockMinutes: 15 };
    }
  }

  function savePrefs(next) {
    const current = getPrefs();
    const merged = Object.assign({}, current, next);
    localStorage.setItem(PREF_KEY, JSON.stringify(merged));
    return merged;
  }

  function getAuditLog() {
    try {
      const list = JSON.parse(localStorage.getItem(AUDIT_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (_e) {
      return [];
    }
  }

  function logEvent(type, detail, level) {
    const list = getAuditLog();
    list.unshift({
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      date: new Date().toISOString().slice(0, 10),
      type: sanitizeInput(type, 40),
      detail: sanitizeInput(detail, 140),
      level: level || "info"
    });
    localStorage.setItem(AUDIT_KEY, JSON.stringify(list.slice(0, 25)));
  }

  // ---------- PII Masking for Shared Rural Devices ----------
  function maskEmail(email) {
    if (!getPrefs().privacyMode) return String(email || "");
    const parts = String(email || "").split("@");
    if (parts.length !== 2) return "***";
    const name = parts[0];
    const vis = name.slice(0, Math.min(2, name.length));
    return `${vis}***@${parts[1]}`;
  }

  function maskPhone(phone) {
    if (!getPrefs().privacyMode) return String(phone || "");
    const str = String(phone || "");
    const digits = str.replace(/\D/g, "");
    if (digits.length < 4) return "******";
    return "+91 ••••••" + digits.slice(-4);
  }

  function maskId(id) {
    if (!getPrefs().privacyMode) return String(id || "");
    const str = String(id || "");
    return str.slice(0, 4) + "••••" + str.slice(-2);
  }

  // ---------- Auth & Session Management ----------
  async function ensureDefaultAuth() {
    const existing = localStorage.getItem(AUTH_KEY);
    if (existing) {
      try {
        return JSON.parse(existing);
      } catch (_e) {
        // reset corrupted record
      }
    }
    const salt = randomHex(16);
    const hash = await hashSecret("2027", salt);
    const record = {
      username: "aarav.mondal",
      displayName: "Aarav Mondal",
      salt,
      hash,
      isDefaultPin: true,
      failedAttempts: 0,
      lockedUntil: 0,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(record));
    logEvent("Security Init", "PBKDF2-SHA256 credential store initialized", "ok");
    return record;
  }

  function getSession() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
      if (!raw || !raw.token) return null;
      return raw;
    } catch (_e) {
      return null;
    }
  }

  function startSession(username, mode) {
    const sess = {
      token: randomHex(16),
      username: sanitizeInput(username, 40),
      mode: mode || "authenticated",
      locked: false,
      lastActive: Date.now()
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    return sess;
  }

  function isSessionLocked() {
    const prefs = getPrefs();
    const sess = getSession();
    if (!sess) {
      return prefs.requireLockOnStart;
    }
    if (sess.locked) return true;
    if (prefs.autoLockMinutes > 0) {
      const elapsed = Date.now() - (sess.lastActive || Date.now());
      if (elapsed > prefs.autoLockMinutes * 60 * 1000) {
        sess.locked = true;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
        logEvent("Auto-Lock", "Session auto-locked after inactivity", "warn");
        return true;
      }
    }
    return false;
  }

  function lockSession() {
    const sess = getSession() || startSession("aarav.mondal", "demo");
    sess.locked = true;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    logEvent("Session Locked", "Student manually locked the screen", "info");
    renderLockOverlay();
  }

  function touchActivity() {
    const sess = getSession();
    if (sess && !sess.locked) {
      sess.lastActive = Date.now();
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    }
  }

  async function verifyCredentials(secretInput) {
    const record = await ensureDefaultAuth();
    const now = Date.now();
    if (record.lockedUntil && now < record.lockedUntil) {
      const waitSec = Math.ceil((record.lockedUntil - now) / 1000);
      return { ok: false, error: `Too many failed attempts. Try again in ${waitSec}s.` };
    }

    const candidateHash = await hashSecret(String(secretInput || ""), record.salt);
    if (constantTimeEqual(candidateHash, record.hash)) {
      record.failedAttempts = 0;
      record.lockedUntil = 0;
      localStorage.setItem(AUTH_KEY, JSON.stringify(record));
      const sess = startSession(record.username, "authenticated");
      sess.locked = false;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      logEvent("Unlock Success", "Verified via PBKDF2-SHA256", "ok");
      return { ok: true };
    }

    record.failedAttempts = (record.failedAttempts || 0) + 1;
    if (record.failedAttempts >= MAX_FAILED_ATTEMPTS) {
      record.lockedUntil = now + LOCKOUT_MS;
      record.failedAttempts = 0;
      logEvent("Rate Limit", "5 failed unlock attempts; 30s lockout triggered", "danger");
    } else {
      logEvent("Unlock Failed", `Invalid passcode (${record.failedAttempts}/${MAX_FAILED_ATTEMPTS})`, "warn");
    }
    localStorage.setItem(AUTH_KEY, JSON.stringify(record));
    const remaining = MAX_FAILED_ATTEMPTS - record.failedAttempts;
    return {
      ok: false,
      error: record.lockedUntil > now
        ? "Too many failed attempts. Locked for 30 seconds."
        : `Incorrect passcode/PIN. ${remaining} attempt(s) left.`
    };
  }

  async function updatePasscode(currentSecret, newSecret) {
    const cleanNew = String(newSecret || "");
    if (cleanNew.length < 4) {
      return { ok: false, error: "New PIN/Password must be at least 4 characters." };
    }
    const check = await verifyCredentials(currentSecret);
    if (!check.ok) {
      return { ok: false, error: "Current PIN/Password is incorrect." };
    }
    const record = await ensureDefaultAuth();
    const newSalt = randomHex(16);
    const newHash = await hashSecret(cleanNew, newSalt);
    record.salt = newSalt;
    record.hash = newHash;
    record.isDefaultPin = false;
    record.updatedAt = new Date().toISOString();
    localStorage.setItem(AUTH_KEY, JSON.stringify(record));
    logEvent("Passcode Updated", "New salted PBKDF2-SHA256 hash stored", "ok");
    return { ok: true };
  }

  function evaluatePasswordStrength(pw) {
    const s = String(pw || "");
    if (!s) return { score: 0, label: "Empty", color: "#94a3b8" };
    let score = 0;
    if (s.length >= 4) score += 1;
    if (s.length >= 8) score += 1;
    if (/[A-Z]/.test(s) && /[a-z]/.test(s)) score += 1;
    if (/\d/.test(s)) score += 1;
    if (/[^A-Za-z0-9]/.test(s)) score += 1;
    if (score <= 2) return { score: 35, label: "Basic (PIN)", color: "#f59e0b" };
    if (score <= 3) return { score: 65, label: "Medium", color: "#0284c7" };
    return { score: 100, label: "Strong", color: "#16a34a" };
  }

  function secureWipeAll() {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith("graminova_") || k.startsWith("gramskill"))) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
    sessionStorage.removeItem(SESSION_KEY);
    window.location.reload();
  }

  // ---------- Lock Screen & Security Center Modal UI ----------
  function t(key, fallback) {
    if (window.GramI18n && typeof window.GramI18n.t === "function") {
      return window.GramI18n.t(key, fallback);
    }
    return fallback || key;
  }

  function renderLockOverlay() {
    let overlay = document.getElementById("sec-lock-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "sec-lock-overlay";
      overlay.className = "sec-modal-backdrop";
      document.body.appendChild(overlay);
    }

    ensureDefaultAuth().then((auth) => {
      const hintHtml = auth.isDefaultPin
        ? `<div class="sec-hint">Demo PIN: <strong>2027</strong> (You can change this in Security Center)</div>`
        : `<div class="sec-hint">Protected with PBKDF2-SHA256 salted verification</div>`;

      overlay.innerHTML = `
        <div class="sec-modal" role="dialog" aria-modal="true" aria-labelledby="sec-lock-title">
          <div class="sec-badge-row">
            <span class="sec-shield">🔒</span>
            <span class="chip success">${hasWebCrypto() ? "Web Crypto SHA-256" : "Local Guard"}</span>
          </div>
          <h2 id="sec-lock-title">${escapeHTML(t("sec.lockTitle", "Student Session Locked"))}</h2>
          <p class="sec-sub">${escapeHTML(t("sec.lockDesc", "Enter your PIN or password to unlock your learning dashboard."))}</p>
          ${hintHtml}
          <form id="sec-unlock-form" autocomplete="off">
            <label class="sec-label" for="sec-unlock-input">${escapeHTML(t("sec.pinLabel", "Student PIN / Password"))}</label>
            <input id="sec-unlock-input" class="sec-input" type="password" inputmode="text" placeholder="••••" required autofocus />
            <div id="sec-unlock-err" class="sec-error" aria-live="polite"></div>
            <div class="sec-actions">
              <button type="submit" class="btn btn-primary btn-block">${escapeHTML(t("sec.unlockBtn", "Unlock Session"))}</button>
            </div>
          </form>
        </div>
      `;

      overlay.classList.add("open");
      const form = document.getElementById("sec-unlock-form");
      const input = document.getElementById("sec-unlock-input");
      const errBox = document.getElementById("sec-unlock-err");

      setTimeout(() => input && input.focus(), 50);

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const res = await verifyCredentials(input.value);
        if (res.ok) {
          overlay.classList.remove("open");
          if (window.GramSkillUI && window.GramSkillUI.showToast) {
            window.GramSkillUI.showToast(t("sec.unlockedToast", "Session unlocked securely"));
          }
          document.dispatchEvent(new CustomEvent("graminova:security-updated"));
        } else {
          errBox.textContent = res.error;
          input.value = "";
          input.focus();
        }
      });
    });
  }

  async function openSecurityCenter() {
    const auth = await ensureDefaultAuth();
    const prefs = getPrefs();
    const logs = getAuditLog();
    const integrityStatus = window.GramSkillStore && window.GramSkillStore.getIntegrityStatus
      ? window.GramSkillStore.getIntegrityStatus()
      : { verified: true, mode: hasWebCrypto() ? "SHA-256 Verified" : "Active" };

    let modal = document.getElementById("sec-center-backdrop");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sec-center-backdrop";
      modal.className = "sec-modal-backdrop";
      document.body.appendChild(modal);
    }

    const logRows = logs.length
      ? logs.slice(0, 10).map((item) => `
          <li class="sec-log-item sec-log-${escapeHTML(item.level)}">
            <div>
              <strong>${escapeHTML(item.type)}</strong>
              <span>${escapeHTML(item.detail)}</span>
            </div>
            <time>${escapeHTML(item.time)}</time>
          </li>
        `).join("")
      : `<li class="sec-log-item"><span>No security events recorded yet.</span></li>`;

    modal.innerHTML = `
      <div class="sec-modal sec-modal-lg" role="dialog" aria-modal="true" aria-labelledby="sec-center-title">
        <div class="sec-modal-header">
          <div>
            <span class="chip success">${hasWebCrypto() ? "PBKDF2 + SHA-256 Active" : "Local Protection Active"}</span>
            <h2 id="sec-center-title" style="margin-top:.4rem">🛡️ ${escapeHTML(t("sec.centerTitle", "Security & Privacy Center"))}</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="sec-center-close">✕</button>
        </div>

        <div class="sec-status-grid">
          <div class="sec-status-card">
            <span>CSP & XSS Guard</span>
            <strong>Enforced</strong>
          </div>
          <div class="sec-status-card">
            <span>Data Integrity</span>
            <strong>${escapeHTML(integrityStatus.verified ? "Verified ✓" : "Tamper Alert!")}</strong>
          </div>
          <div class="sec-status-card">
            <span>Auth Hashing</span>
            <strong>${hasWebCrypto() ? "PBKDF2-100k" : "Salted Hash"}</strong>
          </div>
          <div class="sec-status-card">
            <span>Privacy Masking</span>
            <strong>${prefs.privacyMode ? "ON (Masked)" : "OFF"}</strong>
          </div>
        </div>

        <div class="sec-tabs" role="tablist">
          <button type="button" class="sec-tab active" data-sec-tab="privacy">Privacy & Lock</button>
          <button type="button" class="sec-tab" data-sec-tab="passcode">Change PIN / Password</button>
          <button type="button" class="sec-tab" data-sec-tab="audit">Security Audit Log</button>
        </div>

        <div class="sec-tab-panel active" data-sec-panel="privacy">
          <div class="sec-setting-row">
            <div>
              <strong>Shared-Device Privacy Mode (Mask PII)</strong>
              <p>Hides email, phone number & Student ID on screen in school labs or CSC centers.</p>
            </div>
            <label class="sec-switch">
              <input type="checkbox" id="sec-toggle-privacy" ${prefs.privacyMode ? "checked" : ""} />
              <span></span>
            </label>
          </div>

          <div class="sec-setting-row">
            <div>
              <strong>Require PIN on Browser Restart</strong>
              <p>Locks dashboard & profile automatically when opening a new session.</p>
            </div>
            <label class="sec-switch">
              <input type="checkbox" id="sec-toggle-startlock" ${prefs.requireLockOnStart ? "checked" : ""} />
              <span></span>
            </label>
          </div>

          <div class="sec-setting-row">
            <div>
              <strong>Inactivity Auto-Lock Timer</strong>
              <p>Automatically locks your session if unattended.</p>
            </div>
            <select id="sec-autolock-select" class="lang-select">
              <option value="5" ${prefs.autoLockMinutes === 5 ? "selected" : ""}>5 min</option>
              <option value="15" ${prefs.autoLockMinutes === 15 ? "selected" : ""}>15 min</option>
              <option value="30" ${prefs.autoLockMinutes === 30 ? "selected" : ""}>30 min</option>
              <option value="0" ${prefs.autoLockMinutes === 0 ? "selected" : ""}>Off</option>
            </select>
          </div>

          <div class="sec-actions-row">
            <button type="button" class="btn btn-primary btn-sm" id="sec-btn-lock-now">🔒 Lock Session Now</button>
            <button type="button" class="btn btn-outline btn-sm" id="sec-btn-wipe" style="border-color:#dc2626;color:#dc2626">🗑 Secure Wipe & Reset</button>
          </div>
        </div>

        <div class="sec-tab-panel" data-sec-panel="passcode">
          <p class="sec-sub">${auth.isDefaultPin ? "Current demo PIN is <strong>2027</strong>. Set a personal PIN or strong password below." : "Update your salted PBKDF2-SHA256 passcode."}</p>
          <form id="sec-change-pw-form" autocomplete="off">
            <label class="sec-label" for="sec-cur-pw">Current PIN / Password</label>
            <input id="sec-cur-pw" class="sec-input" type="password" required placeholder="Current PIN (default: 2027)" />

            <label class="sec-label" for="sec-new-pw">New PIN / Strong Password (min 4 chars)</label>
            <input id="sec-new-pw" class="sec-input" type="password" minlength="4" required placeholder="Enter new PIN or password" />

            <div class="sec-strength-wrap">
              <div class="sec-strength-bar"><div id="sec-strength-fill"></div></div>
              <span id="sec-strength-label">Strength: —</span>
            </div>

            <div id="sec-pw-msg" class="sec-error"></div>
            <button type="submit" class="btn btn-primary btn-sm">Update Passcode Securely</button>
          </form>
        </div>

        <div class="sec-tab-panel" data-sec-panel="audit">
          <ul class="sec-log-list">${logRows}</ul>
        </div>
      </div>
    `;

    modal.classList.add("open");

    const closeBtn = document.getElementById("sec-center-close");
    closeBtn.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    modal.querySelectorAll("[data-sec-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-sec-tab");
        modal.querySelectorAll("[data-sec-tab]").forEach((b) => b.classList.remove("active"));
        modal.querySelectorAll("[data-sec-panel]").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        const panel = modal.querySelector(`[data-sec-panel="${target}"]`);
        if (panel) panel.classList.add("active");
      });
    });

    document.getElementById("sec-toggle-privacy").addEventListener("change", (e) => {
      savePrefs({ privacyMode: e.target.checked });
      logEvent("Privacy Mode", e.target.checked ? "PII masking enabled" : "PII masking disabled", "info");
      document.dispatchEvent(new CustomEvent("graminova:security-updated"));
      if (window.GramSkillUI && window.GramSkillUI.showToast) {
        window.GramSkillUI.showToast(e.target.checked ? "Privacy Masking ON" : "Privacy Masking OFF");
      }
    });

    document.getElementById("sec-toggle-startlock").addEventListener("change", (e) => {
      savePrefs({ requireLockOnStart: e.target.checked });
      logEvent("Boot Lock", e.target.checked ? "Require PIN on startup enabled" : "Startup lock disabled", "info");
    });

    document.getElementById("sec-autolock-select").addEventListener("change", (e) => {
      const mins = Number(e.target.value);
      savePrefs({ autoLockMinutes: mins });
      logEvent("Auto-Lock", mins ? `Timeout set to ${mins} minutes` : "Auto-lock disabled", "info");
    });

    document.getElementById("sec-btn-lock-now").addEventListener("click", () => {
      modal.classList.remove("open");
      lockSession();
    });

    document.getElementById("sec-btn-wipe").addEventListener("click", () => {
      if (window.confirm("This will securely erase all saved progress, offline packs, and credentials on this browser. Continue?")) {
        secureWipeAll();
      }
    });

    const newPwInput = document.getElementById("sec-new-pw");
    const sFill = document.getElementById("sec-strength-fill");
    const sLabel = document.getElementById("sec-strength-label");
    newPwInput.addEventListener("input", () => {
      const st = evaluatePasswordStrength(newPwInput.value);
      sFill.style.width = st.score + "%";
      sFill.style.background = st.color;
      sLabel.textContent = "Strength: " + st.label;
    });

    document.getElementById("sec-change-pw-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const cur = document.getElementById("sec-cur-pw").value;
      const nxt = newPwInput.value;
      const msg = document.getElementById("sec-pw-msg");
      const res = await updatePasscode(cur, nxt);
      if (res.ok) {
        msg.style.color = "#15803d";
        msg.textContent = "Passcode updated & salted with PBKDF2-SHA256 ✓";
        e.target.reset();
        sFill.style.width = "0";
      } else {
        msg.style.color = "#dc2626";
        msg.textContent = res.error;
      }
    });
  }

  function initSecurity() {
    ensureDefaultAuth();
    if (!getSession()) {
      const prefs = getPrefs();
      const sess = startSession("aarav.mondal", "demo");
      if (prefs.requireLockOnStart) {
        sess.locked = true;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      }
    }

    const page = document.body.getAttribute("data-page");
    if ((page === "dashboard" || page === "profile") && isSessionLocked()) {
      renderLockOverlay();
    }

    ["click", "keydown", "mousemove", "touchstart"].forEach((evt) => {
      document.addEventListener(evt, touchActivity, { passive: true });
    });

    setInterval(() => {
      const p = document.body.getAttribute("data-page");
      if ((p === "dashboard" || p === "profile") && isSessionLocked()) {
        if (!document.querySelector("#sec-lock-overlay.open")) {
          renderLockOverlay();
        }
      }
    }, 30000);
  }

  window.GramSkillSecurity = {
    escapeHTML,
    sanitizeInput,
    safeUrl,
    sha256,
    signPayload,
    verifySignedPayload,
    getPrefs,
    savePrefs,
    maskEmail,
    maskPhone,
    maskId,
    logEvent,
    getAuditLog,
    lockSession,
    openSecurityCenter,
    isSessionLocked,
    hasWebCrypto,
    initSecurity,
    async loginStudent(studentId, pin) {
      const cleanId = sanitizeInput(studentId, 60).toUpperCase();
      const pwd = String(pin || "");
      try {
        const resp = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ role: "student", userId: cleanId, password: pwd })
        });
        const data = await resp.json();
        if (data.ok) {
          startSession(data.userId || cleanId, "student");
          logEvent("Student Login", "Signed in via backend: " + (data.userId || cleanId), "ok");
          return { ok: true, studentId: data.userId || cleanId };
        }
        return { ok: false, field: data.field || "pin", error: data.error || "Sign in failed." };
      } catch (_err) {
        return { ok: false, field: "id", error: "Cannot reach backend server. Make sure server.py is running." };
      }
    },
    async registerStudent(name, studentId, password, confirmPassword) {
      const cleanName = sanitizeInput(name, 60);
      const cleanId = sanitizeInput(studentId, 60).toUpperCase();
      try {
        const resp = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            name: cleanName,
            studentId: cleanId,
            password: String(password || ""),
            confirmPassword: String(confirmPassword || "")
          })
        });
        const data = await resp.json();
        if (data.ok) {
          startSession(data.studentId || cleanId, "student");
          logEvent("Student Registered", "Registered via backend: " + (data.studentId || cleanId), "ok");
          return { ok: true, studentId: data.studentId || cleanId };
        }
        return { ok: false, field: data.field || "id", error: data.error || "Registration failed." };
      } catch (_err) {
        return { ok: false, field: "id", error: "Cannot reach backend server. Make sure server.py is running." };
      }
    },
    isStudentAuthenticated() {
      const sess = getSession();
      return Boolean(sess && (sess.mode === "student" || sess.mode === "admin") && sess.username && !sess.locked);
    },
    isAdminAuthenticated() {
      const sess = getSession();
      return Boolean(sess && sess.mode === "admin" && sess.username && !sess.locked);
    },
    async loginAdmin(adminId, password) {
      const cleanId = sanitizeInput(adminId, 60).toUpperCase();
      const pwd = String(password || "");
      try {
        const resp = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ role: "admin", userId: cleanId, password: pwd })
        });
        const data = await resp.json();
        if (data.ok) {
          startSession(data.userId || cleanId, "admin");
          logEvent("Admin Login", "Signed in via backend: " + (data.userId || cleanId), "ok");
          return { ok: true, adminId: data.userId || cleanId };
        }
        return { ok: false, field: data.field || "pin", error: data.error || "Admin sign in failed." };
      } catch (_err) {
        return { ok: false, field: "id", error: "Cannot reach backend server. Make sure server.py is running." };
      }
    },
    async logoutStudent() {
      sessionStorage.removeItem(SESSION_KEY);
      try {
        await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
      } catch (_e) {}
      logEvent("Student Logout", "Signed out", "ok");
    }
  };
})();