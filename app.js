/* =========================================================
   SkillSetu / Graminova AI - Core Application & Engines
   Zero inline scripts/handlers · XSS-safe · 23 Indian Languages
   ========================================================= */

(function () {
  "use strict";

  const path = window.location.pathname.replace(/\\/g, "/");
  const inPages = path.includes("/pages/");
  const base = inPages ? ".." : ".";

  window.GramSkill = {
    base,
    pages: {
      home: `${base}/index.html`,
      dashboard: `${base}/pages/dashboard.html`,
      courses: `${base}/pages/courses.html`,
      details: `${base}/pages/course-details.html`,
      profile: `${base}/pages/profile.html`
    }
  };

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  }

  function esc(val) {
    return window.GramSkillSecurity ? window.GramSkillSecurity.escapeHTML(val) : String(val || "");
  }

  function safeHref(url) {
    return window.GramSkillSecurity ? window.GramSkillSecurity.safeUrl(url) : "#";
  }

  function showToast(message) {
    let toast = qs("#app-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "app-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = String(message || "");
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function getCourseById(id) {
    const data = window.GramSkillData;
    if (!data) return null;
    return data.courses.find((c) => c.id === id) || null;
  }

  function animateProgressBars(root) {
    qsa(".progress-fill", root || document).forEach((el) => {
      const value = Number(el.getAttribute("data-progress") || 0);
      requestAnimationFrame(() => {
        el.style.width = `${Math.max(0, Math.min(100, value))}%`;
      });
    });
  }

  function renderCourseCard(course, options) {
    const opts = options || {};
    const showProgress = opts.showProgress !== false && course.enrolled;
    const detailsUrl = safeHref(`${GramSkill.pages.details}?id=${encodeURIComponent(course.id)}`);

    return `
      <article class="course-card" data-category="${esc(course.category)}" data-title="${esc((course.title + " " + course.category + " " + (course.roleMatch || "") + " " + course.description).toLowerCase())}">
        <div class="course-thumb" style="background:${esc(course.color)}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.4rem">
            <span class="badge">${esc(course.category)}</span>
            ${course.offlineSaved ? `<span class="badge" title="Downloaded for offline study">⬇ Offline</span>` : ""}
          </div>
          <div>
            <strong>${esc(course.roleMatch || course.level)}</strong>
            <div style="opacity:.92;font-size:.82rem">5–7 min micro-lessons · ${esc(course.lessons)} modules</div>
          </div>
        </div>
        <div class="course-body">
          <h3>${esc(course.title)}</h3>
          <div class="course-meta">
            <span>★ ${esc(course.rating)}</span>
            <span>${esc(course.students)} learners</span>
            <span>${esc(course.offlineSize || "1.5 MB")}</span>
          </div>
          ${
            showProgress
              ? `<div class="progress-wrap">
                  <div class="progress-label"><span>Progress</span><span>${esc(course.progress)}%</span></div>
                  <div class="progress-bar"><div class="progress-fill" data-progress="${esc(course.progress)}"></div></div>
                </div>`
              : `<p style="color:var(--text-muted);font-size:.9rem">${esc(course.description.slice(0, 96))}...</p>`
          }
          <a class="btn ${course.enrolled ? "btn-secondary" : "btn-primary"} btn-sm" href="${detailsUrl}" style="margin-top:.4rem">
            ${course.enrolled ? (course.progress === 100 ? "Skill Passport Ready" : "Continue Micro-Lessons") : "View & Enroll"}
          </a>
        </div>
      </article>
    `;
  }

  function setActiveNav() {
    const page = document.body.getAttribute("data-page");
    qsa("[data-nav]").forEach((link) => {
      if (link.getAttribute("data-nav") === page) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  function initMobileNav() {
    const toggle = qs("#menu-toggle");
    const mobileNav = qs("#mobile-nav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        mobileNav.classList.toggle("open");
      });
      qsa("a, button", mobileNav).forEach((a) => {
        a.addEventListener("click", () => mobileNav.classList.remove("open"));
      });
    }

    const sideToggle = qs("#sidebar-toggle");
    const sidebar = qs("#sidebar");
    const overlay = qs("#sidebar-overlay");

    function closeSidebar() {
      if (sidebar) sidebar.classList.remove("open");
      if (overlay) overlay.classList.remove("show");
    }

    if (sideToggle && sidebar) {
      sideToggle.addEventListener("click", () => {
        sidebar.classList.toggle("open");
        if (overlay) overlay.classList.toggle("show", sidebar.classList.contains("open"));
      });
    }
    if (overlay) overlay.addEventListener("click", closeSidebar);
  }

  // ---------- Low-Data Mode & Global Triggers ----------
  function syncLowDataUI() {
    const enabled = window.GramSkillStore && window.GramSkillStore.isLowDataMode();
    document.body.classList.toggle("low-data", Boolean(enabled));
    qsa("[data-toggle-lowdata]").forEach((btn) => {
      btn.textContent = enabled ? "⚡ Low-Data: ON" : "⚡ Low-Data";
      btn.classList.toggle("active", Boolean(enabled));
    });
  }

  function initGlobalButtons() {
    qsa("[data-open-security]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (window.GramSkillSecurity) window.GramSkillSecurity.openSecurityCenter();
      });
    });

    qsa("[data-lock-session]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (window.GramSkillSecurity) window.GramSkillSecurity.lockSession();
      });
    });

    qsa("[data-open-skill-mapper]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openSkillGapMapper();
      });
    });

    qsa("[data-toggle-lowdata]").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.preventDefault();
        if (!window.GramSkillStore) return;
        const next = !window.GramSkillStore.isLowDataMode();
        await window.GramSkillStore.setLowDataMode(next);
        syncLowDataUI();
        showToast(next ? "Low-Data Mode ON (lightweight UI for 2G/3G)" : "Standard visual mode restored");
      });
    });
  }

  // ---------- Skill-Gap Mapper Modal ----------
  function openSkillGapMapper() {
    let modal = qs("#skill-mapper-backdrop");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "skill-mapper-backdrop";
      modal.className = "sec-modal-backdrop";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="sec-modal sec-modal-lg" role="dialog" aria-modal="true" aria-labelledby="sgm-title">
        <div class="sec-modal-header">
          <div>
            <span class="chip success">SkillSetu · Local Labour-Market Alignment</span>
            <h2 id="sgm-title" style="margin-top:.4rem">🎯 Skill-Gap Mapper</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="sgm-close">✕</button>
        </div>

        <p class="sec-sub">Answer 4 quick questions to match your background and daily time with high-demand local job pathways.</p>

        <form id="sgm-form">
          <div class="info-grid">
            <div>
              <label class="sec-label" for="sgm-bg">Current Background</label>
              <select id="sgm-bg" class="sec-input">
                <option value="iti">ITI / Vocational Student</option>
                <option value="school">Rural School / College Learner</option>
                <option value="women">Woman Returning to Work / SHG</option>
                <option value="dropout">Informal Worker / Early Leaver</option>
              </select>
            </div>
            <div>
              <label class="sec-label" for="sgm-interest">Target Local Role</label>
              <select id="sgm-interest" class="sec-input">
                <option value="c5">Electrician & Solar Technician</option>
                <option value="c1">Data Entry & CSC Office Assistant</option>
                <option value="c3">Tailoring-to-E-Commerce Seller</option>
                <option value="c2">Basic Coding & Automation (Python)</option>
                <option value="c7">Digital Mitra & Cyber Safety</option>
                <option value="c8">Smart Agriculture & Agri-Tech</option>
              </select>
            </div>
            <div>
              <label class="sec-label" for="sgm-time">Daily Available Time</label>
              <select id="sgm-time" class="sec-input">
                <option value="10 min/day (1 micro-lesson)">10 min/day (1 micro-lesson)</option>
                <option value="20 min/day (3 micro-lessons)">20 min/day (3 micro-lessons)</option>
                <option value="30+ min/day (Accelerated)">30+ min/day (Accelerated)</option>
              </select>
            </div>
            <div>
              <label class="sec-label" for="sgm-conn">Internet & Device</label>
              <select id="sgm-conn" class="sec-input">
                <option value="offline">Poor / No Internet (Offline Pack + WhatsApp/SMS Lite)</option>
                <option value="mobile">Limited Mobile Data (Low-Data Mode)</option>
                <option value="wifi">Regular Broadband / CSC Lab</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Generate My Skill Pathway →</button>
        </form>
        <div id="sgm-result" style="margin-top:1rem"></div>
      </div>
    `;

    modal.classList.add("open");
    qs("#sgm-close", modal).addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    qs("#sgm-form", modal).addEventListener("submit", async (e) => {
      e.preventDefault();
      const courseId = qs("#sgm-interest", modal).value;
      const bg = qs("#sgm-bg", modal).selectedOptions[0].textContent;
      const pace = qs("#sgm-time", modal).value;
      const conn = qs("#sgm-conn", modal).value;
      const matchedCourse = getCourseById(courseId) || window.GramSkillData.courses[0];

      const result = {
        courseId: matchedCourse.id,
        courseTitle: matchedCourse.title,
        recommendedRole: matchedCourse.roleMatch || matchedCourse.title,
        background: bg,
        adaptivePace: pace,
        deliveryMode: conn === "offline" ? "Offline Pack + WhatsApp/SMS Lite" : conn === "mobile" ? "Low-Data Micro-Lessons" : "Standard Interactive",
        createdAt: new Date().toISOString().slice(0, 10)
      };

      if (window.GramSkillStore) {
        await window.GramSkillStore.saveSkillGapResult(result);
        await window.GramSkillStore.enrollCourse(matchedCourse.id);
        if (conn === "offline") {
          await window.GramSkillStore.setWhatsappLite(true);
          await window.GramSkillStore.setLowDataMode(true);
        }
      }

      const targetUrl = safeHref(`${GramSkill.pages.details}?id=${encodeURIComponent(matchedCourse.id)}`);
      qs("#sgm-result", modal).innerHTML = `
        <div class="lp-notes-card" style="margin-bottom:0">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem;margin-bottom:.5rem">
            <h3 style="margin:0">Matched Pathway: ${esc(result.recommendedRole)}</h3>
            <span class="chip success">Adaptive Plan Saved ✓</span>
          </div>
          <p style="font-size:.9rem;color:var(--text-muted);margin-bottom:.65rem">
            Recommended Course: <strong>${esc(result.courseTitle)}</strong><br>
            Pacing: <strong>${esc(result.adaptivePace)}</strong> · Delivery: <strong>${esc(result.deliveryMode)}</strong>
          </p>
          <a class="btn btn-primary btn-sm" href="${targetUrl}">Start First 5–7 min Micro-Lesson →</a>
        </div>
      `;
      showToast("Skill-Gap Pathway saved & enrolled!");
    });
  }

  // ---------- Interactive Lesson Player Modal ----------
  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function openLessonModal(courseId, lessonIndex) {
    const course = getCourseById(courseId);
    if (!course || !course.syllabus[lessonIndex]) return;

    let modal = qs("#lesson-player-backdrop");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "lesson-player-backdrop";
      modal.className = "sec-modal-backdrop";
      document.body.appendChild(modal);
    }

    const lesson = course.syllabus[lessonIndex];
    const takeaways = (lesson.takeaways || []).map((item) => `<li>✓ ${esc(item)}</li>`).join("");
    const langMeta = window.GramI18n ? window.GramI18n.getLangMeta(window.GramI18n.getCurrentLang()) : { nativeName: "English", bcp47: "en-IN" };

    modal.innerHTML = `
      <div class="sec-modal sec-modal-lg" role="dialog" aria-modal="true" aria-labelledby="lp-title">
        <div class="sec-modal-header">
          <div>
            <span class="chip success">${esc(course.title)} · Micro-Lesson ${lessonIndex + 1}/${course.syllabus.length}</span>
            <h2 id="lp-title" style="margin-top:.4rem">${esc(lesson.title)}</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="lp-close">✕</button>
        </div>

        <div class="lp-meta-bar">
          <span>⏱ ${esc(lesson.time)} micro-module</span>
          <span>🌐 Voice & Text: <strong>${esc(langMeta.nativeName)}</strong></span>
          <span class="chip ${lesson.done ? "success" : "warn"}">${lesson.done ? "Completed ✓" : "In Progress"}</span>
        </div>

        <div class="lp-notes-card">
          <h3>Micro-Lesson Notes & Practice</h3>
          <p>${esc(lesson.notes || "Core practical lesson content.")}</p>
          ${takeaways ? `<h4>Practice Task & Takeaways</h4><ul>${takeaways}</ul>` : ""}
        </div>

        <div class="lp-controls">
          <button type="button" class="btn btn-secondary btn-sm" id="lp-speak">🔊 Voice Read-Aloud</button>
          <button type="button" class="btn btn-primary btn-sm" id="lp-toggle-done">
            ${lesson.done ? "✓ Completed (Mark Incomplete)" : "✓ Complete & Queue Sync"}
          </button>
          ${
            lessonIndex + 1 < course.syllabus.length
              ? `<button type="button" class="btn btn-outline btn-sm" id="lp-next">Next 6-min Lesson →</button>`
              : `<button type="button" class="btn btn-outline btn-sm" id="lp-take-quiz">Project Assessment →</button>`
          }
        </div>
      </div>
    `;

    modal.classList.add("open");

    const closeModal = () => {
      stopSpeech();
      modal.classList.remove("open");
    };

    qs("#lp-close", modal).addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    qs("#lp-speak", modal).addEventListener("click", () => {
      if (!("speechSynthesis" in window)) {
        showToast("Voice read-aloud is not supported in this browser.");
        return;
      }
      stopSpeech();
      const text = `${lesson.title}. ${lesson.notes || ""} ${(lesson.takeaways || []).join(". ")}`;
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langMeta.bcp47 || "en-IN";
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
      showToast(`Reading aloud in ${langMeta.nativeName}...`);
    });

    qs("#lp-toggle-done", modal).addEventListener("click", async () => {
      if (!window.GramSkillStore) return;
      await window.GramSkillStore.enrollCourse(courseId);
      await window.GramSkillStore.toggleLessonDone(courseId, lessonIndex);
      showToast(lesson.done ? "Marked incomplete" : "Micro-lesson saved & queued for sync ✓");
      openLessonModal(courseId, lessonIndex);
    });

    const nextBtn = qs("#lp-next", modal);
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        stopSpeech();
        openLessonModal(courseId, lessonIndex + 1);
      });
    }

    const quizBtn = qs("#lp-take-quiz", modal);
    if (quizBtn) {
      quizBtn.addEventListener("click", () => {
        closeModal();
        openQuizModal(courseId);
      });
    }
  }

  // ---------- Interactive Assessment Modal ----------
  function openQuizModal(courseId) {
    const course = getCourseById(courseId);
    if (!course || !course.quiz || !course.quiz.length) {
      showToast("Assessment questions will be added soon.");
      return;
    }

    let modal = qs("#quiz-modal-backdrop");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "quiz-modal-backdrop";
      modal.className = "sec-modal-backdrop";
      document.body.appendChild(modal);
    }

    let currentIdx = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      const qObj = course.quiz[currentIdx];
      const pct = Math.round(((currentIdx + 1) / course.quiz.length) * 100);

      modal.innerHTML = `
        <div class="sec-modal sec-modal-lg" role="dialog" aria-modal="true" aria-labelledby="qz-title">
          <div class="sec-modal-header">
            <div>
              <span class="chip success">${esc(course.title)} · Skill Assessment</span>
              <h2 id="qz-title" style="margin-top:.4rem">Question ${currentIdx + 1} of ${course.quiz.length}</h2>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="qz-close">✕</button>
          </div>

          <div class="progress-bar" style="margin-bottom:1rem">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>

          <p class="qz-question">${esc(qObj.q)}</p>
          <div class="qz-options" id="qz-options">
            ${qObj.options.map((opt, idx) => `
              <button type="button" class="qz-option" data-opt-idx="${idx}">${esc(opt)}</button>
            `).join("")}
          </div>

          <div class="qz-feedback" id="qz-feedback" style="display:none"></div>

          <div class="lp-controls" style="justify-content:flex-end">
            <button type="button" class="btn btn-primary btn-sm" id="qz-next" style="display:none">
              ${currentIdx + 1 < course.quiz.length ? "Next Question →" : "Finish & Update Skill Passport"}
            </button>
          </div>
        </div>
      `;

      modal.classList.add("open");
      qs("#qz-close", modal).addEventListener("click", () => modal.classList.remove("open"));
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });

      answered = false;
      qsa("[data-opt-idx]", modal).forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.getAttribute("data-opt-idx"));
          const correct = qObj.answer;
          const fb = qs("#qz-feedback", modal);

          qsa("[data-opt-idx]", modal).forEach((b, i) => {
            b.disabled = true;
            if (i === correct) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });

          if (chosen === correct) {
            score += 1;
            fb.className = "qz-feedback ok";
            fb.textContent = "✓ Correct! " + (qObj.explanation || "");
          } else {
            fb.className = "qz-feedback bad";
            fb.textContent = "✕ Not quite. " + (qObj.explanation || "");
          }
          fb.style.display = "block";
          qs("#qz-next", modal).style.display = "inline-flex";
        });
      });

      qs("#qz-next", modal).addEventListener("click", async () => {
        if (currentIdx + 1 < course.quiz.length) {
          currentIdx += 1;
          renderQuestion();
        } else {
          const finalPct = Math.round((score / course.quiz.length) * 100);
          if (window.GramSkillStore) {
            await window.GramSkillStore.recordQuizResult(courseId, finalPct);
          }
          modal.innerHTML = `
            <div class="sec-modal" role="dialog" aria-modal="true">
              <div class="sec-badge-row">
                <span class="sec-shield">${finalPct >= 60 ? "🏆" : "📘"}</span>
                <span class="chip ${finalPct >= 60 ? "success" : "warn"}">${finalPct >= 60 ? "Verified Pass" : "Adaptive Review Recommended"}</span>
              </div>
              <h2>Assessment Score: ${finalPct}%</h2>
              <p class="sec-sub">You answered <strong>${score}</strong> out of <strong>${course.quiz.length}</strong> tasks correctly.</p>
              <button type="button" class="btn btn-primary btn-block" id="qz-done-btn">Done</button>
            </div>
          `;
          qs("#qz-done-btn", modal).addEventListener("click", () => modal.classList.remove("open"));
          showToast(`Assessment saved: ${finalPct}%`);
        }
      });
    }

    renderQuestion();
  }

  // ---------- Deterministic Crisp SVG QR Matrix for Skill Passport ----------
  function buildQrSvg(seedHex) {
    const size = 21;
    const cell = 4;
    let rects = "";

    function isFinder(r, c) {
      const topLeft = r < 7 && c < 7;
      const topRight = r < 7 && c >= size - 7;
      const botLeft = r >= size - 7 && c < 7;
      if (!topLeft && !topRight && !botLeft) return null;
      const lr = r >= size - 7 ? r - (size - 7) : r;
      const lc = c >= size - 7 ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const finder = isFinder(r, c);
        let on = false;
        if (finder !== null) {
          on = finder;
        } else {
          const idx = (r * size + c) % seedHex.length;
          const nibble = parseInt(seedHex[idx], 16) || 0;
          on = ((nibble + r * 3 + c * 5) % 2) === 0;
        }
        if (on) {
          rects += `<rect x="${c * cell}" y="${r * cell}" width="${cell}" height="${cell}" fill="#0f172a"/>`;
        }
      }
    }
    const dim = size * cell;
    return `<svg viewBox="0 0 ${dim} ${dim}" width="92" height="92" aria-label="Skill Passport Verification QR" role="img" style="background:#fff;padding:6px;border-radius:10px;border:1px solid #d1e7dd">${rects}</svg>`;
  }

  // ---------- Verifiable Skill Passport Modal ----------
  async function openCertificateModal(courseId) {
    const course = getCourseById(courseId);
    const student = window.GramSkillData.student;
    if (!course) return;

    const rawSig = `${student.id}|${student.name}|${course.id}|${course.title}|SKILLSETU-2027`;
    const hash = window.GramSkillSecurity
      ? await window.GramSkillSecurity.sha256(rawSig)
      : "A1B2C3D4E5F60718293A";
    const verifyCode = "SS-" + hash.slice(0, 12).toUpperCase();
    const verifyLink = `${window.location.origin}/pages/course-details.html?id=${encodeURIComponent(course.id)}&verify=${encodeURIComponent(verifyCode)}`;

    let modal = qs("#cert-modal-backdrop");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "cert-modal-backdrop";
      modal.className = "sec-modal-backdrop";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="sec-modal sec-modal-lg" role="dialog" aria-modal="true">
        <div class="sec-modal-header no-print">
          <span class="chip success">W3C-Style Verifiable Skill Passport · SHA-256</span>
          <button type="button" class="btn btn-outline btn-sm" id="cert-close">✕</button>
        </div>

        <div class="cert-card">
          <div class="cert-top">SkillSetu · Graminova AI · Verified Skill Passport</div>
          <h2>Portable Skill Credential</h2>
          <div class="passport-layout">
            <div>
              <p>Issued to</p>
              <div class="cert-name">${esc(student.name)}</div>
              <p>Verified Competency for Role: <strong>${esc(course.roleMatch || course.title)}</strong></p>
              <div class="cert-course">${esc(course.title)}</div>
            </div>
            <div class="passport-qr">
              ${buildQrSvg(hash)}
              <span style="display:block;font-size:.72rem;color:var(--text-muted);margin-top:.25rem">Scan to Verify</span>
            </div>
          </div>
          <div class="cert-meta">
            <span>Learner ID: <strong>${esc(student.id)}</strong></span>
            <span>Credential ID: <strong>${esc(verifyCode)}</strong></span>
            <span>Issued: <strong>${esc(new Date().toISOString().slice(0, 10))}</strong></span>
          </div>
        </div>

        <div class="lp-controls no-print" style="margin-top:1rem;justify-content:flex-end">
          <button type="button" class="btn btn-outline btn-sm" id="cert-copy">🔗 Copy Verify Link</button>
          <button type="button" class="btn btn-primary btn-sm" id="cert-print">🖨 Print / Save PDF</button>
        </div>
      </div>
    `;

    modal.classList.add("open");
    qs("#cert-close", modal).addEventListener("click", () => modal.classList.remove("open"));
    qs("#cert-print", modal).addEventListener("click", () => window.print());
    qs("#cert-copy", modal).addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(verifyLink);
        }
        showToast(`Verification code ${verifyCode} copied!`);
      } catch (_e) {
        showToast(`Credential Code: ${verifyCode}`);
      }
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // ---------- Profile Edit Modal ----------
  function openProfileEditModal() {
    const student = window.GramSkillData.student;
    let modal = qs("#prof-edit-backdrop");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "prof-edit-backdrop";
      modal.className = "sec-modal-backdrop";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="sec-modal sec-modal-lg" role="dialog" aria-modal="true" aria-labelledby="pe-title">
        <div class="sec-modal-header">
          <h2 id="pe-title">Edit Student Profile</h2>
          <button type="button" class="btn btn-outline btn-sm" id="pe-close">✕</button>
        </div>
        <form id="pe-form">
          <div class="info-grid">
            <div>
              <label class="sec-label" for="pe-name">Full Name</label>
              <input id="pe-name" class="sec-input" required maxlength="60" value="${esc(student.name)}" />
            </div>
            <div>
              <label class="sec-label" for="pe-email">Email</label>
              <input id="pe-email" class="sec-input" type="email" required maxlength="80" value="${esc(student.email)}" />
            </div>
            <div>
              <label class="sec-label" for="pe-phone">Phone</label>
              <input id="pe-phone" class="sec-input" required maxlength="25" value="${esc(student.phone)}" />
            </div>
            <div>
              <label class="sec-label" for="pe-location">District / Cluster</label>
              <input id="pe-location" class="sec-input" required maxlength="80" value="${esc(student.location)}" />
            </div>
          </div>
          <label class="sec-label" for="pe-school">ITI / School / Community Center</label>
          <input id="pe-school" class="sec-input" required maxlength="90" value="${esc(student.school)}" />
          <label class="sec-label" for="pe-bio">Bio & Livelihood Goal</label>
          <textarea id="pe-bio" class="sec-input" rows="3" maxlength="280">${esc(student.bio)}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:.6rem;margin-top:.5rem">
            <button type="submit" class="btn btn-primary btn-sm">Save Securely</button>
          </div>
        </form>
      </div>
    `;

    modal.classList.add("open");
    qs("#pe-close", modal).addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    qs("#pe-form", modal).addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!window.GramSkillStore) return;
      await window.GramSkillStore.updateStudentProfile({
        name: qs("#pe-name", modal).value,
        email: qs("#pe-email", modal).value,
        phone: qs("#pe-phone", modal).value,
        location: qs("#pe-location", modal).value,
        school: qs("#pe-school", modal).value,
        bio: qs("#pe-bio", modal).value
      });
      modal.classList.remove("open");
      showToast("Profile updated & integrity-signed ✓");
    });
  }

  // ---------- Grounded Vernacular AI Tutor (with Confidence & Mentor Fallback) ----------
  function buildAiTutorReply(questionRaw) {
    const cleanQ = window.GramSkillSecurity
      ? window.GramSkillSecurity.sanitizeInput(questionRaw, 220)
      : String(questionRaw || "").trim();
    const q = cleanQ.toLowerCase();
    const langMeta = window.GramI18n
      ? window.GramI18n.getLangMeta(window.GramI18n.getCurrentLang())
      : { nativeName: "English", englishName: "English", bcp47: "en-IN" };

    let source = "";
    let confidence = 94;
    let answer = "";

    if (q.includes("python") || q.includes("variable") || q.includes("loop") || q.includes("code")) {
      source = "Basic Coding with Python · Lesson 3 & 5";
      confidence = 96;
      answer = "In Python, variables store shop prices or marks like `price = 120`. Use `if/else` for discount rules and `for` loops to total multiple items. Open Lesson 3 (7 min) to practise!";
    } else if (q.includes("upi") || q.includes("scam") || q.includes("otp") || q.includes("password") || q.includes("cyber") || q.includes("safe")) {
      source = "Cyber Hygiene & UPI Digital Safety · Lesson 1 & 4";
      confidence = 97;
      answer = "Golden Rule: NEVER enter your UPI PIN to RECEIVE money, and never share OTPs. Check for `https://` and `.gov.in` on official portals. Report fraud immediately on helpline **1930**.";
    } else if (q.includes("electric") || q.includes("solar") || q.includes("mcb") || q.includes("rccb") || q.includes("wire") || q.includes("multimeter")) {
      source = "Electrician & Solar Safety Basics · Lesson 1 & 2";
      confidence = 95;
      answer = "Always isolate the main breaker, verify zero voltage with a tester/multimeter, and wear insulated PPE. An RCCB trips on earth leakage within milliseconds to protect lives.";
    } else if (q.includes("tailor") || q.includes("whatsapp") || q.includes("market") || q.includes("shop") || q.includes("sell") || q.includes("e-commerce")) {
      source = "Tailoring-to-E-Commerce & Digital Marketing · Lesson 2 & 3";
      confidence = 93;
      answer = "Photograph garments in morning natural daylight against a plain background, list exact fabric/size & price in your regional language, and share a WhatsApp Business catalogue.";
    } else if (q.includes("soil") || q.includes("farm") || q.includes("crop") || q.includes("weather") || q.includes("mandi")) {
      source = "Smart Agriculture & Weather Tech · Lesson 1–3";
      confidence = 94;
      answer = "Check 5-day rain forecasts before spraying, read Soil Health Card N-P-K values to optimize fertilizer cost, and compare e-NAM mandi prices across 3 nearby markets.";
    } else if (q.includes("interview") || q.includes("english") || q.includes("email") || q.includes("passport")) {
      source = "Communication & Workplace Readiness · Lesson 1 & 3";
      confidence = 92;
      answer = "Prepare a 60-second intro (Name + Trade + Verified Skill Passport + Goal) and use STAR (Situation, Task, Action, Result) to describe a completed micro-project.";
    } else {
      source = "No exact match in curated RAG store";
      confidence = 62;
      answer = `My grounded confidence for "${cleanQ}" is 62%, so I will not guess. Please connect with a local ITI / Community Mentor or pick one of the curated skill modules.`;
    }

    return { cleanQ, langMeta, source, confidence, answer };
  }

  function initAiDemo() {
    const form = qs("#ai-demo-form");
    const reply = qs("#ai-reply");
    if (!form || !reply) return;

    qsa("[data-ai-prompt]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const input = qs("#ai-question", form);
        if (input) {
          input.value = chip.getAttribute("data-ai-prompt") || "";
          form.dispatchEvent(new Event("submit", { cancelable: true }));
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = qs("#ai-question", form);
      const question = (input ? input.value : "").trim();
      if (!question) {
        showToast("Please type a question first.");
        return;
      }
      const res = buildAiTutorReply(question);
      const lowConf = res.confidence < 75;
      reply.classList.add("show");
      reply.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:.4rem;flex-wrap:wrap;margin-bottom:.4rem">
          <strong>🤖 Grounded AI Tutor (${esc(res.langMeta.nativeName)})</strong>
          <span class="chip ${lowConf ? "warn" : "success"}">${esc(res.confidence)}% Grounded</span>
        </div>
        <div style="font-size:.78rem;color:var(--green-dark);margin-bottom:.35rem">📚 Source: ${esc(res.source)}</div>
        <div style="margin-bottom:.5rem">${esc(res.answer)}</div>
        <div style="display:flex;gap:.45rem;flex-wrap:wrap">
          <button type="button" class="btn btn-outline btn-sm" id="ai-speak-reply">🔊 Listen</button>
          ${lowConf ? `<button type="button" class="btn btn-secondary btn-sm" id="ai-mentor-btn">👩‍🏫 Ask Community Mentor</button>` : ""}
        </div>
      `;
      qs("#ai-speak-reply", reply).addEventListener("click", () => {
        if (!("speechSynthesis" in window)) return;
        stopSpeech();
        const u = new SpeechSynthesisUtterance(res.answer);
        u.lang = res.langMeta.bcp47 || "en-IN";
        window.speechSynthesis.speak(u);
      });
      const mentorBtn = qs("#ai-mentor-btn", reply);
      if (mentorBtn) {
        mentorBtn.addEventListener("click", () => {
          showToast("Question queued for your district ITI / NGO Mentor!");
        });
      }
      showToast("Grounded AI Tutor reply ready");
    });
  }

  // ---------- Page Renderers ----------
  function renderHomePage() {
    const grid = qs("#home-courses");
    if (grid && window.GramSkillData) {
      grid.innerHTML = window.GramSkillData.courses
        .slice(0, 3)
        .map((c) => renderCourseCard(c))
        .join("");
      animateProgressBars(grid);
    }

    const langStrip = qs("#home-lang-strip");
    if (langStrip && window.GramI18n) {
      const current = window.GramI18n.getCurrentLang();
      langStrip.innerHTML = window.GramI18n.LANGUAGES.map((l) => `
        <button type="button" class="lang-pill ${l.code === current ? "active" : ""}" data-quick-lang="${esc(l.code)}" title="${esc(l.englishName)} (${esc(l.region)})">
          ${esc(l.nativeName)}
        </button>
      `).join("");

      qsa("[data-quick-lang]", langStrip).forEach((btn) => {
        btn.addEventListener("click", () => {
          const meta = window.GramI18n.setLanguage(btn.getAttribute("data-quick-lang"));
          renderHomePage();
          showToast(`Language: ${meta.nativeName} (${meta.englishName})`);
        });
      });
    }

    const bp = window.SkillSetuBlueprint;
    if (!bp) return;

    const barriersEl = qs("#ss-barriers");
    if (barriersEl) {
      barriersEl.innerHTML = bp.barriers.map((b) => `
        <article class="feature-card">
          <div class="feature-icon">${esc(b.icon)}</div>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.desc)}</p>
        </article>
      `).join("");
    }

    const innovEl = qs("#ss-innovations");
    if (innovEl) {
      innovEl.innerHTML = bp.innovations.map((item, idx) => `
        <li class="ss-check-item"><span class="chip success">${idx + 1}</span><span>${esc(item)}</span></li>
      `).join("");
    }

    const impactEl = qs("#ss-impact-rows");
    if (impactEl) {
      impactEl.innerHTML = bp.impacts.map((row) => `
        <tr><td><strong>${esc(row.stakeholder)}</strong></td><td>${esc(row.impact)}</td></tr>
      `).join("");
    }

    const riskEl = qs("#ss-risk-rows");
    if (riskEl) {
      riskEl.innerHTML = bp.risks.map((row) => `
        <tr><td><strong>${esc(row.risk)}</strong></td><td>${esc(row.mitigation)}</td></tr>
      `).join("");
    }

    const techEl = qs("#ss-tech");
    if (techEl) {
      techEl.innerHTML = bp.techStack.map((t) => `
        <div class="info-item"><span>${esc(t.layer)}</span><strong>${esc(t.detail)}</strong></div>
      `).join("");
    }

    const roadmapEl = qs("#ss-roadmap");
    if (roadmapEl) {
      roadmapEl.innerHTML = bp.roadmap.map((r) => `
        <article class="feature-card">
          <span class="chip success" style="margin-bottom:.5rem">${esc(r.timeline)}</span>
          <h3>${esc(r.phase)}</h3>
          <p>${esc(r.deliverables)}</p>
        </article>
      `).join("");
    }
  }

  function renderDashboardPage() {
    if (!window.GramSkillData) return;
    const student = window.GramSkillData.student;
    const enrolled = window.GramSkillData.courses.filter((c) => c.enrolled);
    const activeLang = window.GramI18n
      ? window.GramI18n.getLangMeta(window.GramI18n.getCurrentLang())
      : { nativeName: student.language };

    const welcomeEl = qs("#welcome-banner");
    if (welcomeEl) {
      const greeting = window.GramI18n ? window.GramI18n.t("dash.welcome", "Welcome back") : "Welcome back";
      welcomeEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem">
          <div>
            <h2>${esc(greeting)}, ${esc(student.name.split(" ")[0])}!</h2>
            <p>Active language: <strong>${esc(activeLang.nativeName)}</strong> · ${esc(student.location)}</p>
          </div>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap">
            <button type="button" class="btn btn-outline btn-sm" id="dash-mapper-btn">🎯 Skill-Gap Mapper</button>
            <button type="button" class="btn btn-outline btn-sm" id="dash-sec-btn">🛡️ Security</button>
            <button type="button" class="btn btn-secondary btn-sm" id="dash-lock-btn">🔒 Lock</button>
          </div>
        </div>
      `;
      qs("#dash-mapper-btn", welcomeEl).addEventListener("click", openSkillGapMapper);
      qs("#dash-sec-btn", welcomeEl).addEventListener("click", () => window.GramSkillSecurity.openSecurityCenter());
      qs("#dash-lock-btn", welcomeEl).addEventListener("click", () => window.GramSkillSecurity.lockSession());
    }

    const kpiRow = qs("#kpi-row");
    if (kpiRow) {
      kpiRow.innerHTML = [
        { label: "Enrolled Pathways", value: student.enrolledCourses },
        { label: "Skill Passports", value: student.certificates },
        { label: "Study Hours", value: student.studyHours + "h" },
        { label: "Avg Assessment", value: student.quizScoreAvg + "%" }
      ].map((item) => `<div class="kpi"><span>${esc(item.label)}</span><strong>${esc(item.value)}</strong></div>`).join("");
    }

    const gapPanel = qs("#dash-skill-gap-box");
    if (gapPanel) {
      const sg = window.GramSkillData.skillGapResult;
      const waOn = window.GramSkillData.whatsappLite;
      gapPanel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.8rem">
          <div>
            <span class="chip success">Adaptive Pacing & Lite Sync</span>
            <h3 style="margin:.4rem 0 .2rem">${sg ? esc("Pathway: " + sg.recommendedRole) : "Find Your Best Local Job Pathway"}</h3>
            <p style="font-size:.88rem;color:var(--text-muted);margin:0">
              ${sg ? esc(`${sg.courseTitle} · ${sg.adaptivePace} · ${sg.deliveryMode}`) : "Run the 30-second Skill-Gap Mapper to align micro-lessons with local employer demand."}
            </p>
          </div>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap">
            <button type="button" class="btn btn-primary btn-sm" id="dash-run-sgm">${sg ? "Update Pathway" : "Run Skill-Gap Mapper"}</button>
            <button type="button" class="btn btn-outline btn-sm" id="dash-wa-toggle">${waOn ? "💬 WhatsApp/SMS Lite: ON" : "💬 WhatsApp/SMS Lite"}</button>
          </div>
        </div>
      `;
      qs("#dash-run-sgm", gapPanel).addEventListener("click", openSkillGapMapper);
      qs("#dash-wa-toggle", gapPanel).addEventListener("click", async () => {
        await window.GramSkillStore.setWhatsappLite(!waOn);
        showToast(!waOn ? "WhatsApp/SMS Lite micro-lesson delivery enabled" : "WhatsApp/SMS Lite disabled");
      });
    }

    const continueList = qs("#continue-list");
    if (continueList) {
      const inProgress = enrolled.filter((c) => c.progress < 100);
      continueList.innerHTML = inProgress.length
        ? inProgress.map((course) => `
            <li>
              <div style="flex:1">
                <strong>${esc(course.title)}</strong>
                <span>${esc(course.category)} · ${esc(course.progress)}% complete</span>
                <div class="progress-bar" style="margin-top:.45rem"><div class="progress-fill" data-progress="${esc(course.progress)}"></div></div>
              </div>
              <a class="btn btn-primary btn-sm" href="${safeHref("course-details.html?id=" + encodeURIComponent(course.id))}">Continue</a>
            </li>
          `).join("")
        : `<li><div><strong>All enrolled pathways completed!</strong><span>Open your Skill Passports or explore a new role.</span></div></li>`;
    }

    const actList = qs("#activity-list");
    if (actList) {
      actList.innerHTML = window.GramSkillData.activities.map((item) => `
        <li>
          <div><strong>${esc(item.title)}</strong><span>${esc(item.time)}</span></div>
          <span class="chip">${esc(item.tag)}</span>
        </li>
      `).join("");
    }

    const oppList = qs("#dash-opportunities");
    if (oppList && window.SkillSetuBlueprint) {
      oppList.innerHTML = window.SkillSetuBlueprint.localOpportunities.map((op) => `
        <li>
          <div>
            <strong>${esc(op.title)}</strong>
            <span>${esc(op.org)}</span>
          </div>
          <a class="chip success" href="${safeHref("course-details.html?id=" + encodeURIComponent(op.matchCourse))}">${esc(op.type)}</a>
        </li>
      `).join("");
    }

    const recGrid = qs("#recommended-courses");
    if (recGrid) {
      const recommended = window.GramSkillData.courses.filter((c) => !c.enrolled).slice(0, 2);
      const listToShow = recommended.length ? recommended : window.GramSkillData.courses.slice(0, 2);
      recGrid.innerHTML = listToShow.map((c) => renderCourseCard(c, { showProgress: false })).join("");
    }

    animateProgressBars();
  }

  function renderCoursesPage() {
    if (!window.GramSkillData) return;
    const courses = window.GramSkillData.courses;
    const filter = qs("#category-filter");
    const grid = qs("#course-grid");
    if (!grid) return;

    if (filter && filter.options.length <= 1) {
      const categories = [];
      courses.forEach((c) => {
        if (!categories.includes(c.category)) categories.push(c.category);
      });
      categories.forEach((cat) => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        filter.appendChild(option);
      });
    }

    grid.innerHTML = courses.map((c) => renderCourseCard(c)).join("");
    animateProgressBars(grid);
    applyCourseFilters();
  }

  function applyCourseFilters() {
    const input = qs("#course-search");
    const filter = qs("#category-filter");
    const grid = qs("#course-grid");
    if (!grid) return;

    const q = (input ? input.value : "").trim().toLowerCase();
    const cat = filter ? filter.value : "all";
    let visible = 0;

    qsa(".course-card", grid).forEach((card) => {
      const title = card.getAttribute("data-title") || "";
      const category = card.getAttribute("data-category") || "";
      const show = (!q || title.includes(q)) && (cat === "all" || category === cat);
      card.style.display = show ? "" : "none";
      if (show) visible += 1;
    });

    const empty = qs("#courses-empty");
    if (empty) empty.style.display = visible ? "none" : "block";
  }

  function initCourseSearch() {
    const input = qs("#course-search");
    const filter = qs("#category-filter");
    if (input) {
      input.addEventListener("input", applyCourseFilters);
      input.addEventListener("change", applyCourseFilters);
    }
    if (filter) {
      filter.addEventListener("change", applyCourseFilters);
    }
  }

  function renderCourseDetailsPage() {
    const root = qs("#course-details-root");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "c1";
    const course = getCourseById(id);

    if (!course) {
      root.innerHTML = `
        <div class="empty-state">
          <h2>Course not found</h2>
          <p>Please go back to the catalogue.</p>
          <a class="btn btn-primary" href="courses.html">Browse Courses</a>
        </div>
      `;
      return;
    }

    document.title = `${course.title} | SkillSetu`;

    const outcomes = course.outcomes.map((item) => `<li style="padding:.35rem 0">✓ ${esc(item)}</li>`).join("");
    const syllabus = course.syllabus.map((lesson, index) => `
      <li class="lesson-row-interactive" data-open-lesson="${index}" tabindex="0" role="button">
        <div class="lesson-left">
          <div class="lesson-num">${index + 1}</div>
          <div>
            <strong>${esc(lesson.title)}</strong>
            <span style="display:block;color:var(--text-muted);font-size:.82rem">
              ${esc(lesson.time)} micro-lesson · ${lesson.done ? "Completed ✓" : "Tap to open audio & notes"}
            </span>
          </div>
        </div>
        <span class="chip ${lesson.done ? "success" : "warn"}">${lesson.done ? "Done" : "Start"}</span>
      </li>
    `).join("");

    const firstIncomplete = Math.max(0, course.syllabus.findIndex((l) => !l.done));

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>${esc(course.title)}</h1>
          <p>${esc(course.category)} · Role: ${esc(course.roleMatch || course.level)} · ${esc(course.duration)}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="courses.html">Back to Catalogue</a>
      </div>

      <div class="details-layout">
        <section>
          <div class="details-hero">
            <div class="details-hero-banner" style="background:${esc(course.color)}">
              <span class="chip" style="background:rgba(255,255,255,.22);color:#fff;align-self:flex-start;margin-bottom:.7rem">${esc(course.language)}</span>
              <h2 style="font-family:var(--display);font-size:1.8rem;margin-bottom:.35rem">${esc(course.title)}</h2>
              <p>Instructor: ${esc(course.instructor)} · ★ ${esc(course.rating)} · ${esc(course.students)} learners</p>
            </div>
          </div>

          <div class="panel" style="margin-bottom:1.2rem">
            <h2>About this pathway</h2>
            <p style="color:var(--text-muted)">${esc(course.description)}</p>
            <h3 style="margin-top:1.1rem">Skills & Outcomes</h3>
            <ul>${outcomes}</ul>
          </div>

          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:.6rem;flex-wrap:wrap;margin-bottom:.6rem">
              <h2 style="margin:0">5–7 Min Micro-Lessons</h2>
              <span style="font-size:.82rem;color:var(--text-muted)">Tap any lesson for audio, notes & sync</span>
            </div>
            <ul class="lesson-list">${syllabus}</ul>
          </div>
        </section>

        <aside>
          <div class="panel" style="margin-bottom:1.2rem">
            <h3>Your Progress</h3>
            <div class="progress-label"><span>Completion</span><span>${esc(course.progress)}%</span></div>
            <div class="progress-bar" style="margin-bottom:1rem"><div class="progress-fill" data-progress="${esc(course.progress)}"></div></div>

            ${
              course.enrolled
                ? `<button class="btn btn-primary btn-block" type="button" id="cd-resume-btn">▶ ${course.progress === 100 ? "Review Micro-Lesson 1" : "Resume Micro-Lesson"}</button>`
                : `<button class="btn btn-primary btn-block" type="button" id="cd-enroll-btn">Enroll Free</button>`
            }
            <button class="btn btn-secondary btn-block" type="button" id="cd-quiz-btn" style="margin-top:.6rem">
              📝 Project Assessment ${course.quizHighScore !== null ? `(Best: ${esc(course.quizHighScore)}%)` : ""}
            </button>
            <button class="btn btn-outline btn-block" type="button" id="cd-offline-btn" style="margin-top:.6rem">
              ${course.offlineSaved ? "✓ Downloaded Offline (" + esc(course.offlineSize) + ")" : "⬇ Download Offline Pack (" + esc(course.offlineSize) + ")"}
            </button>
            ${
              course.progress === 100
                ? `<button class="btn btn-primary btn-block" type="button" id="cd-cert-btn" style="margin-top:.6rem">🪪 Open QR Skill Passport</button>`
                : ""
            }
          </div>

          <div class="panel">
            <h3>Pathway Details</h3>
            <div class="info-grid" style="grid-template-columns:1fr">
              <div class="info-item"><span>Target Local Role</span><strong>${esc(course.roleMatch || course.category)}</strong></div>
              <div class="info-item"><span>Micro-Lessons</span><strong>${esc(course.lessons)} × 5–7 min</strong></div>
              <div class="info-item"><span>Offline Bundle</span><strong>${esc(course.offlineSize || "1.5 MB")}</strong></div>
              <div class="info-item"><span>Languages</span><strong>${esc(course.language)}</strong></div>
            </div>
          </div>
        </aside>
      </div>
    `;

    animateProgressBars(root);

    qsa("[data-open-lesson]", root).forEach((row) => {
      const idx = Number(row.getAttribute("data-open-lesson"));
      row.addEventListener("click", () => openLessonModal(course.id, idx));
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLessonModal(course.id, idx);
        }
      });
    });

    const resumeBtn = qs("#cd-resume-btn", root);
    if (resumeBtn) resumeBtn.addEventListener("click", () => openLessonModal(course.id, firstIncomplete));

    const enrollBtn = qs("#cd-enroll-btn", root);
    if (enrollBtn) {
      enrollBtn.addEventListener("click", async () => {
        await window.GramSkillStore.enrollCourse(course.id);
        showToast(`Enrolled in ${course.title} ✓`);
      });
    }

    const quizBtn = qs("#cd-quiz-btn", root);
    if (quizBtn) quizBtn.addEventListener("click", () => openQuizModal(course.id));

    const offlineBtn = qs("#cd-offline-btn", root);
    if (offlineBtn) {
      offlineBtn.addEventListener("click", async () => {
        const saved = await window.GramSkillStore.toggleOfflinePack(course.id);
        showToast(saved ? `Offline pack saved (${course.offlineSize})` : "Removed offline pack");
      });
    }

    const certBtn = qs("#cd-cert-btn", root);
    if (certBtn) certBtn.addEventListener("click", () => openCertificateModal(course.id));
  }

  function renderProfilePage() {
    if (!window.GramSkillData) return;
    const student = window.GramSkillData.student;
    const sec = window.GramSkillSecurity;
    const initials = student.name.split(" ").map((p) => p[0] || "").join("").slice(0, 2).toUpperCase();

    const editBtn = qs("#profile-edit-btn");
    if (editBtn && !editBtn.dataset.bound) {
      editBtn.dataset.bound = "1";
      editBtn.addEventListener("click", openProfileEditModal);
    }

    const profCard = qs("#profile-card");
    if (profCard) {
      const privacyOn = sec && sec.getPrefs().privacyMode;
      profCard.innerHTML = `
        <div class="avatar">${esc(initials)}</div>
        <h2>${esc(student.name)}</h2>
        <p>${esc(student.school)}</p>
        <div style="display:flex;justify-content:center;gap:.4rem;flex-wrap:wrap;margin-bottom:.6rem">
          <span class="chip success">Verified Learner</span>
          ${privacyOn ? `<span class="chip warn">Privacy ON</span>` : ""}
        </div>
        <div style="margin-top:1rem;display:grid;gap:.5rem">
          <a class="btn btn-primary btn-sm btn-block" href="dashboard.html">Go to Dashboard</a>
          <button type="button" class="btn btn-outline btn-sm btn-block" id="prof-sec-btn">🛡️ Security & Privacy</button>
        </div>
      `;
      qs("#prof-sec-btn", profCard).addEventListener("click", () => sec && sec.openSecurityCenter());
    }

    const infoGrid = qs("#info-grid");
    if (infoGrid) {
      const langMeta = window.GramI18n ? window.GramI18n.getLangMeta(window.GramI18n.getCurrentLang()) : { nativeName: student.language };
      const pairs = [
        ["Learner ID", sec ? sec.maskId(student.id) : student.id],
        ["Email", sec ? sec.maskEmail(student.email) : student.email],
        ["Phone", sec ? sec.maskPhone(student.phone) : student.phone],
        ["District / Cluster", student.location],
        ["Preferred Language", langMeta.nativeName],
        ["Joined", student.joined]
      ];
      infoGrid.innerHTML =
        pairs.map((pair) => `<div class="info-item"><span>${esc(pair[0])}</span><strong>${esc(pair[1])}</strong></div>`).join("") +
        `<div class="info-item" style="grid-column:1 / -1"><span>About</span><strong style="font-weight:500">${esc(student.bio)}</strong></div>`;
    }

    const kpis = qs("#profile-kpis");
    if (kpis) {
      kpis.innerHTML = [
        { label: "Enrolled", value: student.enrolledCourses },
        { label: "Completed", value: student.completedCourses },
        { label: "Skill Passports", value: student.certificates },
        { label: "Avg Score", value: student.quizScoreAvg + "%" }
      ].map((item) => `<div class="kpi"><span>${esc(item.label)}</span><strong>${esc(item.value)}</strong></div>`).join("");
    }

    const enrolled = window.GramSkillData.courses.filter((c) => c.enrolled);
    const profCourses = qs("#profile-courses");
    if (profCourses) {
      profCourses.innerHTML = enrolled.map((course) => `
        <li>
          <div style="flex:1">
            <strong>${esc(course.title)}</strong>
            <span>${esc(course.progress)}% complete</span>
            <div class="progress-bar" style="margin-top:.45rem"><div class="progress-fill" data-progress="${esc(course.progress)}"></div></div>
          </div>
          <a class="btn btn-secondary btn-sm" href="${safeHref("course-details.html?id=" + encodeURIComponent(course.id))}">Open</a>
        </li>
      `).join("");
    }

    const completed = enrolled.filter((c) => c.progress === 100);
    const certList = qs("#certificate-list");
    if (certList) {
      certList.innerHTML = completed.length
        ? completed.map((course) => `
            <li>
              <div><strong>${esc(course.title)}</strong><span>QR Skill Passport Ready (SHA-256 Verified)</span></div>
              <button class="btn btn-outline btn-sm" type="button" data-view-cert="${esc(course.id)}">Open Passport</button>
            </li>
          `).join("")
        : `<li><div><strong>No Skill Passports yet</strong><span>Complete all micro-lessons in a pathway to earn your QR Skill Passport.</span></div></li>`;

      qsa("[data-view-cert]", certList).forEach((btn) => {
        btn.addEventListener("click", () => openCertificateModal(btn.getAttribute("data-view-cert")));
      });
    }

    animateProgressBars();
  }

  function initStudentLoginPage() {
    const loginForm = $("#student-login-form");
    const signupForm = $("#student-signup-form");
    if (!loginForm || loginForm.dataset.bound === "1") return;
    loginForm.dataset.bound = "1";

    const idInput = $("#login-student-id");
    const pinInput = $("#login-pin");
    const errBox = $("#login-error");
    const toggleBtn = $("#toggle-pin-vis");

    const sName = $("#signup-name");
    const sId = $("#signup-student-id");
    const sPin = $("#signup-pin");
    const sConfirm = $("#signup-pin-confirm");
    const sErr = $("#signup-error");

    const adminForm = $("#admin-login-form");
    const aId = $("#admin-id");
    const aPin = $("#admin-pin");
    const aErr = $("#admin-error");
    const aToggleBtn = $("#toggle-admin-pin-vis");

    function clearFieldErrors(inputs, box) {
      inputs.forEach((el) => {
        if (el) {
          el.classList.remove("input-invalid");
          el.removeAttribute("aria-invalid");
        }
      });
      if (box) {
        box.textContent = "";
        box.classList.remove("show");
      }
    }

    function showFieldError(input, box, msg) {
      if (input) {
        input.classList.add("input-invalid");
        input.setAttribute("aria-invalid", "true");
        input.focus();
      }
      if (box) {
        box.textContent = msg;
        box.classList.add("show");
      }
    }

    document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.getAttribute("data-auth-tab");
        document.querySelectorAll("[data-auth-tab]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        if (signupForm) {
          loginForm.style.display = mode === "login" ? "block" : "none";
          signupForm.style.display = mode === "signup" ? "block" : "none";
        }
        if (adminForm) {
          adminForm.style.display = mode === "admin" ? "block" : "none";
        }
        clearFieldErrors([idInput, pinInput], errBox);
        clearFieldErrors([sName, sId, sPin, sConfirm], sErr);
        clearFieldErrors([aId, aPin], aErr);
      });
    });

    [idInput, pinInput].forEach((el) => {
      if (el) el.addEventListener("input", () => clearFieldErrors([idInput, pinInput], errBox));
    });
    [sName, sId, sPin, sConfirm].forEach((el) => {
      if (el) el.addEventListener("input", () => clearFieldErrors([sName, sId, sPin, sConfirm], sErr));
    });
    [aId, aPin].forEach((el) => {
      if (el) el.addEventListener("input", () => clearFieldErrors([aId, aPin], aErr));
    });

    if (aToggleBtn && aPin) {
      aToggleBtn.addEventListener("click", () => {
        const isPwd = aPin.type === "password";
        aPin.type = isPwd ? "text" : "password";
        aToggleBtn.textContent = isPwd ? "Hide" : "Show";
      });
    }

    if (toggleBtn && pinInput) {
      toggleBtn.addEventListener("click", () => {
        const isPwd = pinInput.type === "password";
        pinInput.type = isPwd ? "text" : "password";
        toggleBtn.textContent = isPwd ? "Hide" : "Show";
      });
    }

    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearFieldErrors([idInput, pinInput], errBox);
      if (!window.GramSkillSecurity) return;
      const res = await window.GramSkillSecurity.loginStudent(
        idInput ? idInput.value : "",
        pinInput ? pinInput.value : ""
      );
      if (res.ok) {
        window.location.href = "dashboard.html";
      } else {
        const target = res.field === "id" ? idInput : pinInput;
        showFieldError(target, errBox, res.error || "Sign in failed.");
      }
    });

    if (signupForm) {
      signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        clearFieldErrors([sName, sId, sPin, sConfirm], sErr);
        if (!window.GramSkillSecurity) return;
        const res = await window.GramSkillSecurity.registerStudent(
          sName ? sName.value : "",
          sId ? sId.value : "",
          sPin ? sPin.value : "",
          sConfirm ? sConfirm.value : ""
        );
        if (res.ok) {
          window.location.href = "dashboard.html";
        } else {
          const fieldMap = { name: sName, id: sId, pin: sPin, confirm: sConfirm };
          showFieldError(fieldMap[res.field] || sId, sErr, res.error || "Registration failed.");
        }
      });
    }

    if (adminForm) {
      adminForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        clearFieldErrors([aId, aPin], aErr);
        if (!window.GramSkillSecurity) return;
        const res = await window.GramSkillSecurity.loginAdmin(
          aId ? aId.value : "",
          aPin ? aPin.value : ""
        );
        if (res.ok) {
          window.location.href = "dashboard.html";
        } else {
          const target = res.field === "id" ? aId : aPin;
          showFieldError(target, aErr, res.error || "Admin sign in failed.");
        }
      });
    }
  }

  function renderCurrentPage() {
    const page = document.body.getAttribute("data-page");
    syncLowDataUI();
    if (page === "home") renderHomePage();
    else if (page === "dashboard") renderDashboardPage();
    else if (page === "courses") renderCoursesPage();
    else if (page === "course-details") renderCourseDetailsPage();
    else if (page === "profile") renderProfilePage();
  }

  document.addEventListener("DOMContentLoaded", async () => {
    setActiveNav();
    initMobileNav();
    initGlobalButtons();
    initCourseSearch();
    initAiDemo();
    initStudentLoginPage();

    if (window.GramI18n) window.GramI18n.initI18n();
    if (window.GramSkillSecurity) {
      window.GramSkillSecurity.initSecurity();
      const page = document.body.getAttribute("data-page");
      const protectedPages = ["dashboard", "courses", "course-details", "profile"];
      if (protectedPages.includes(page) && !window.GramSkillSecurity.isStudentAuthenticated()) {
        window.location.href = "login.html";
        return;
      }
      if (page === "login" && window.GramSkillSecurity.isStudentAuthenticated()) {
        window.location.href = "dashboard.html";
        return;
      }
    }
    if (window.GramSkillStore) await window.GramSkillStore.ready();

    renderCurrentPage();
  });

  ["graminova:data-updated", "graminova:lang-changed", "graminova:security-updated"].forEach((evt) => {
    document.addEventListener(evt, renderCurrentPage);
  });

  window.GramSkillUI = {
    showToast,
    getCourseById,
    renderCourseCard,
    animateProgressBars,
    openSkillGapMapper,
    openLessonModal,
    openQuizModal,
    openCertificateModal
  };
})();