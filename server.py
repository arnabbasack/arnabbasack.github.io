"""Hardened local static + SQLite API server for SkillSetu · Graminova AI (127.0.0.1:5500)."""

from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import time

HOST = "127.0.0.1"
PORT = 5500
ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "data" / "skillsetu.db"
SESSION_COOKIE = "skillsetu_sid"
SESSION_TTL_SEC = 60 * 60 * 12  # 12 hours

STUDENT_ID_RE = re.compile(r"^STU-\d{4}-\d{2,4}$")
ADMIN_ID_RE = re.compile(r"^ADM-\d{4}-\d{2,4}$")


def hash_password(password: str, salt_hex: str | None = None) -> tuple[str, str]:
    salt = bytes.fromhex(salt_hex) if salt_hex else secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 120_000)
    return salt.hex(), dk.hex()


def verify_password(password: str, salt_hex: str, expected_hash: str) -> bool:
    _, computed = hash_password(password, salt_hex)
    return hmac.compare_digest(computed, expected_hash)


def validate_password_rules(password: str) -> str | None:
    if not password:
        return "Please enter your password."
    if any(ch.isspace() for ch in password):
        return "Password cannot contain spaces."
    if len(password) < 8 or len(password) > 20:
        return "Password must be between 8 and 20 characters."
    if not re.search(r"[a-z]", password):
        return "Password must include at least 1 lowercase letter (a-z)."
    if not re.search(r"[A-Z]", password):
        return "Password must include at least 1 uppercase letter (A-Z)."
    if not re.search(r"[^A-Za-z0-9]", password):
        return "Password must include at least 1 special character (e.g., @, #, $, !)."
    return None


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with get_db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT UNIQUE NOT NULL,
                role TEXT NOT NULL CHECK(role IN ('student', 'admin')),
                name TEXT NOT NULL,
                salt TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                created_at INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                role TEXT NOT NULL,
                created_at INTEGER NOT NULL,
                expires_at INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS progress (
                user_id TEXT NOT NULL,
                course_id TEXT NOT NULL,
                completed_lessons TEXT NOT NULL DEFAULT '[]',
                quiz_score INTEGER NOT NULL DEFAULT 0,
                updated_at INTEGER NOT NULL,
                PRIMARY KEY (user_id, course_id)
            );
            """
        )
        now = int(time.time())
        for uid, role, name, pwd in [
            ("STU-2026-01", "student", "Demo Student", "Student@2026"),
            ("ADM-2026-01", "admin", "System Admin", "Admin@2026"),
        ]:
            exists = conn.execute("SELECT 1 FROM users WHERE user_id = ?", (uid,)).fetchone()
            if not exists:
                salt, p_hash = hash_password(pwd)
                conn.execute(
                    "INSERT INTO users (user_id, role, name, salt, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                    (uid, role, name, salt, p_hash, now),
                )
        conn.commit()


class SecureStaticHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
            "img-src 'self' data:; font-src 'self' https://fonts.gstatic.com; connect-src 'self'; "
            "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';",
        )
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Permissions-Policy", "geolocation=(), microphone=(), camera=()")
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def list_directory(self, path):
        self.send_error(403, "Directory listing disabled")
        return None

    def _send_json(self, status: int, payload: dict, cookie_header: str | None = None):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if cookie_header:
            self.send_header("Set-Cookie", cookie_header)
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length <= 0 or length > 65_536:
            return {}
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
            return data if isinstance(data, dict) else {}
        except Exception:
            return {}

    def _get_session_user(self):
        raw_cookie = self.headers.get("Cookie", "")
        if not raw_cookie:
            return None
        cookie = SimpleCookie()
        cookie.load(raw_cookie)
        morsel = cookie.get(SESSION_COOKIE)
        if not morsel:
            return None
        token = morsel.value
        now = int(time.time())
        with get_db() as conn:
            row = conn.execute(
                """
                SELECT s.user_id, s.role, u.name
                FROM sessions s
                JOIN users u ON u.user_id = s.user_id
                WHERE s.token = ? AND s.expires_at > ?
                """,
                (token, now),
            ).fetchone()
            return dict(row) if row else None

    def do_GET(self):
        if self.path == "/api/auth/me":
            user = self._get_session_user()
            if not user:
                return self._send_json(401, {"ok": False, "error": "Not authenticated"})
            return self._send_json(200, {"ok": True, "user": user})

        if self.path == "/api/progress":
            user = self._get_session_user()
            if not user:
                return self._send_json(401, {"ok": False, "error": "Not authenticated"})
            with get_db() as conn:
                rows = conn.execute(
                    "SELECT course_id, completed_lessons, quiz_score, updated_at FROM progress WHERE user_id = ?",
                    (user["user_id"],),
                ).fetchall()
            items = [
                {
                    "course_id": r["course_id"],
                    "completed_lessons": json.loads(r["completed_lessons"]),
                    "quiz_score": r["quiz_score"],
                    "updated_at": r["updated_at"],
                }
                for r in rows
            ]
            return self._send_json(200, {"ok": True, "progress": items})

        if self.path == "/api/admin/students":
            user = self._get_session_user()
            if not user or user["role"] != "admin":
                return self._send_json(403, {"ok": False, "error": "Admin access required"})
            with get_db() as conn:
                rows = conn.execute(
                    "SELECT user_id, name, created_at FROM users WHERE role = 'student' ORDER BY created_at DESC"
                ).fetchall()
            return self._send_json(200, {"ok": True, "students": [dict(r) for r in rows]})

        return super().do_GET()

    def do_POST(self):
        if self.path == "/api/auth/register":
            data = self._read_json()
            name = str(data.get("name", "")).strip()
            uid = str(data.get("studentId", "")).strip().upper()
            pwd = str(data.get("password", ""))
            confirm = str(data.get("confirmPassword", ""))

            if len(name) < 2 or len(name) > 60:
                return self._send_json(400, {"ok": False, "field": "name", "error": "Please enter your full name (at least 2 characters)."})
            if not STUDENT_ID_RE.test(uid) if hasattr(STUDENT_ID_RE, "test") else not STUDENT_ID_RE.match(uid):
                return self._send_json(400, {"ok": False, "field": "id", "error": "Student ID must follow the fixed format STU-YYYY-NN (e.g., STU-2026-02)."})
            pwd_err = validate_password_rules(pwd)
            if pwd_err:
                return self._send_json(400, {"ok": False, "field": "pin", "error": pwd_err})
            if pwd != confirm:
                return self._send_json(400, {"ok": False, "field": "confirm", "error": "Confirm Password does not match."})

            now = int(time.time())
            salt, p_hash = hash_password(pwd)
            token = secrets.token_urlsafe(32)
            with get_db() as conn:
                if conn.execute("SELECT 1 FROM users WHERE user_id = ?", (uid,)).fetchone():
                    return self._send_json(409, {"ok": False, "field": "id", "error": "This Student ID is already registered."})
                conn.execute(
                    "INSERT INTO users (user_id, role, name, salt, password_hash, created_at) VALUES (?, 'student', ?, ?, ?, ?)",
                    (uid, name, salt, p_hash, now),
                )
                conn.execute(
                    "INSERT INTO sessions (token, user_id, role, created_at, expires_at) VALUES (?, ?, 'student', ?, ?)",
                    (token, uid, now, now + SESSION_TTL_SEC),
                )
                conn.commit()
            cookie_hdr = f"{SESSION_COOKIE}={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age={SESSION_TTL_SEC}"
            return self._send_json(200, {"ok": True, "studentId": uid, "role": "student", "name": name}, cookie_hdr)

        if self.path == "/api/auth/login":
            data = self._read_json()
            role = str(data.get("role", "student")).strip().lower()
            uid = str(data.get("userId", "")).strip().upper()
            pwd = str(data.get("password", ""))

            if role == "admin":
                if not ADMIN_ID_RE.match(uid):
                    return self._send_json(400, {"ok": False, "field": "id", "error": "Admin ID must follow ADM-YYYY-NN (e.g., ADM-2026-01)."})
            else:
                role = "student"
                if not STUDENT_ID_RE.match(uid):
                    return self._send_json(400, {"ok": False, "field": "id", "error": "Student ID must follow STU-YYYY-NN (e.g., STU-2026-01)."})

            pwd_err = validate_password_rules(pwd)
            if pwd_err:
                return self._send_json(400, {"ok": False, "field": "pin", "error": pwd_err})

            with get_db() as conn:
                user = conn.execute(
                    "SELECT user_id, role, name, salt, password_hash FROM users WHERE user_id = ? AND role = ?",
                    (uid, role),
                ).fetchone()
                if not user or not verify_password(pwd, user["salt"], user["password_hash"]):
                    return self._send_json(401, {"ok": False, "field": "pin", "error": "Invalid ID or password."})

                now = int(time.time())
                token = secrets.token_urlsafe(32)
                conn.execute(
                    "INSERT INTO sessions (token, user_id, role, created_at, expires_at) VALUES (?, ?, ?, ?, ?)",
                    (token, uid, role, now, now + SESSION_TTL_SEC),
                )
                conn.commit()
            cookie_hdr = f"{SESSION_COOKIE}={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age={SESSION_TTL_SEC}"
            return self._send_json(200, {"ok": True, "userId": uid, "role": role, "name": user["name"]}, cookie_hdr)

        if self.path == "/api/auth/logout":
            raw_cookie = self.headers.get("Cookie", "")
            if raw_cookie:
                cookie = SimpleCookie()
                cookie.load(raw_cookie)
                morsel = cookie.get(SESSION_COOKIE)
                if morsel:
                    with get_db() as conn:
                        conn.execute("DELETE FROM sessions WHERE token = ?", (morsel.value,))
                        conn.commit()
            cookie_hdr = f"{SESSION_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0"
            return self._send_json(200, {"ok": True}, cookie_hdr)

        if self.path == "/api/progress":
            user = self._get_session_user()
            if not user:
                return self._send_json(401, {"ok": False, "error": "Not authenticated"})
            data = self._read_json()
            course_id = str(data.get("course_id", "")).strip()
            completed = json.dumps(data.get("completed_lessons", []))
            quiz_score = int(data.get("quiz_score", 0) or 0)
            if not course_id:
                return self._send_json(400, {"ok": False, "error": "course_id is required"})
            now = int(time.time())
            with get_db() as conn:
                conn.execute(
                    """
                    INSERT INTO progress (user_id, course_id, completed_lessons, quiz_score, updated_at)
                    VALUES (?, ?, ?, ?, ?)
                    ON CONFLICT(user_id, course_id) DO UPDATE SET
                      completed_lessons = excluded.completed_lessons,
                      quiz_score = excluded.quiz_score,
                      updated_at = excluded.updated_at
                    """,
                    (user["user_id"], course_id, completed, quiz_score, now),
                )
                conn.commit()
            return self._send_json(200, {"ok": True})

        return self._send_json(404, {"ok": False, "error": "API route not found"})


if __name__ == "__main__":
    init_db()
    os.chdir(ROOT)
    with ThreadingHTTPServer((HOST, PORT), SecureStaticHandler) as httpd:
        print(f"SkillSetu · Graminova AI Backend running on http://{HOST}:{PORT}/index.html")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
