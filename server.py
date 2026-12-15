#!/usr/bin/env python3
"""
Phorjo University (มหาวิทยาลัยพ่อโจ) — Multi-Page Real-Time Admission & Teacher Server
Zero-dependency Python 3 server using built-in SQLite (100% free local DB)
and Server-Sent Events (SSE) for real-time updates across all open tabs.
"""

import hashlib
import json
import os
import queue
import random
import secrets
import sqlite3
import threading
from datetime import datetime
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "phorjo_admissions.db")
PORT = int(os.environ.get("PORT", "8765"))

sse_clients = []
sse_lock = threading.Lock()


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100000)
    return f"{salt}${dk.hex()}"


def verify_password(password, stored):
    try:
        salt, _ = stored.split("$", 1)
        return secrets.compare_digest(hash_password(password, salt), stored)
    except Exception:
        return False


def init_db():
    with get_db() as conn:
        # Student / Applicant accounts
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                prefix TEXT NOT NULL,
                full_name TEXT NOT NULL,
                citizen_id TEXT UNIQUE NOT NULL,
                email TEXT UNIQUE NOT NULL,
                phone TEXT NOT NULL,
                school TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        if conn.execute("SELECT COUNT(*) FROM users").fetchone()[0] == 0:
            conn.execute(
                """
                INSERT INTO users (prefix, full_name, citizen_id, email, phone, school, password_hash, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    "นาย",
                    "ต้นกล้า พ่อโจรักโลก",
                    "1509900123456",
                    "tonkla.pju@example.com",
                    "089-123-4567",
                    "โรงเรียนสันทรายวิทยาคม",
                    hash_password("pju123456"),
                    "15 ธ.ค. 2569 09:00 น.",
                ),
            )

        # Teacher / Admissions Committee accounts
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS teachers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                staff_code TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                role TEXT NOT NULL,
                faculty TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL
            )
            """
        )
        if conn.execute("SELECT COUNT(*) FROM teachers").fetchone()[0] == 0:
            default_teachers = [
                (
                    "TCH-001",
                    "อ.ชญานิศ โค้ดสร้างสรรค์",
                    "กรรมการตรวจพอร์ตโฟลิโอ",
                    "คณะวิทยาศาสตร์และเทคโนโลยีดิจิทัล",
                    "teacher@pju.ac.th",
                    hash_password("teacher123"),
                ),
                (
                    "ADM-001",
                    "คุณพัชรี ยินดีต้อนรับ",
                    "หัวหน้างานรับสมัครนักศึกษา (TCAS)",
                    "สำนักบริหารและพัฒนาวิชาการ",
                    "admission@pju.ac.th",
                    hash_password("admin123"),
                ),
                (
                    "DEAN-001",
                    "รศ.ดร.กนกพร ศรีล้านนา",
                    "คณบดีคณะเกษตรนวัตกรรมและอาหาร",
                    "คณะเกษตรนวัตกรรมและอาหาร",
                    "dean.agro@pju.ac.th",
                    hash_password("dean123"),
                ),
            ]
            conn.executemany(
                """
                INSERT INTO teachers (staff_code, name, role, faculty, email, password_hash)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                default_teachers,
            )

        # Applications table
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS applications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                app_id TEXT UNIQUE NOT NULL,
                round TEXT NOT NULL,
                faculty TEXT NOT NULL,
                major TEXT NOT NULL,
                prefix TEXT NOT NULL,
                full_name TEXT NOT NULL,
                citizen_id TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                gpax TEXT NOT NULL,
                school TEXT NOT NULL,
                scholarship TEXT,
                portfolio_file_name TEXT,
                portfolio_file_size TEXT,
                portfolio_data_url TEXT DEFAULT '',
                portfolio_url TEXT,
                statement TEXT,
                submitted_at TEXT NOT NULL,
                stage INTEGER NOT NULL DEFAULT 1,
                review_score INTEGER,
                review_note TEXT DEFAULT '',
                reviewed_by TEXT DEFAULT ''
            )
            """
        )

        # Migrate existing DB columns if upgrading from older schema
        cols = {r[1] for r in conn.execute("PRAGMA table_info(applications)").fetchall()}
        migrations = [
            ("portfolio_data_url", "TEXT DEFAULT ''"),
            ("review_score", "INTEGER"),
            ("review_note", "TEXT DEFAULT ''"),
            ("reviewed_by", "TEXT DEFAULT ''"),
        ]
        for col_name, col_def in migrations:
            if col_name not in cols:
                conn.execute(f"ALTER TABLE applications ADD COLUMN {col_name} {col_def}")

        if conn.execute("SELECT COUNT(*) FROM applications").fetchone()[0] == 0:
            samples = [
                (
                    "PJU70-00001",
                    "รอบที่ 1 Portfolio (แฟ้มสะสมผลงาน)",
                    "คณะเกษตรนวัตกรรมและอาหาร",
                    "เกษตรแม่นยำและสมาร์ทฟาร์ม (วท.บ.)",
                    "นาย",
                    "ต้นกล้า พ่อโจรักโลก",
                    "1509900123456",
                    "tonkla.pju@example.com",
                    "089-123-4567",
                    "3.68",
                    "โรงเรียนสันทรายวิทยาคม",
                    "ทุนนวัตกรลูกพ่อโจ (เรียนดี/ผลงานเด่น)",
                    "Portfolio_Tonkla_SmartFarm.pdf",
                    "4.2 MB",
                    "",
                    "https://drive.google.com/example-portfolio",
                    "มีความสนใจด้านเซนเซอร์เกษตรอัจฉริยะและเคยทำโครงงานโรงเรือนควบคุมความชื้นอัตโนมัติ",
                    "15 ธ.ค. 2569 09:00 น.",
                    2,
                    88,
                    "โครงงานสมาร์ทฟาร์มมีรายละเอียดครบถ้วน เหมาะสมเข้าสัมภาษณ์",
                    "รศ.ดร.กนกพร ศรีล้านนา",
                ),
                (
                    "PJU70-00002",
                    "รอบที่ 1 Portfolio (แฟ้มสะสมผลงาน)",
                    "คณะวิทยาศาสตร์และเทคโนโลยีดิจิทัล",
                    "วิทยาการคอมพิวเตอร์และปัญญาประดิษฐ์ (วท.บ.)",
                    "นางสาว",
                    "ปภาดา โค้ดสร้างอนาคต",
                    "1509900654321",
                    "papada.dev@example.com",
                    "081-555-2026",
                    "3.89",
                    "โรงเรียนยุพราชวิทยาลัย",
                    "ทุนนวัตกรลูกพ่อโจ (เรียนดี/ผลงานเด่น)",
                    "Portfolio_Papada_AI.pdf",
                    "3.1 MB",
                    "",
                    "https://github.com/papada-demo",
                    "พัฒนาเว็บแอปตรวจโรคใบข้าวด้วย AI และชนะเลิศการแข่งขันโครงงานคอมพิวเตอร์ภาคเหนือ",
                    "15 ธ.ค. 2569 09:05 น.",
                    3,
                    94,
                    "ผลงาน AI โดดเด่นมาก ผ่านเกณฑ์เรียกสัมภาษณ์รอบที่ 1",
                    "อ.ชญานิศ โค้ดสร้างสรรค์",
                ),
            ]
            conn.executemany(
                """
                INSERT INTO applications (
                    app_id, round, faculty, major, prefix, full_name, citizen_id,
                    email, phone, gpax, school, scholarship, portfolio_file_name,
                    portfolio_file_size, portfolio_data_url, portfolio_url, statement,
                    submitted_at, stage, review_score, review_note, reviewed_by
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                samples,
            )
        conn.commit()


def row_to_dict(row):
    keys = row.keys()
    return {
        "appId": row["app_id"],
        "round": row["round"],
        "faculty": row["faculty"],
        "major": row["major"],
        "prefix": row["prefix"],
        "fullName": row["full_name"],
        "citizenId": row["citizen_id"],
        "email": row["email"],
        "phone": row["phone"],
        "gpax": row["gpax"],
        "school": row["school"],
        "scholarship": row["scholarship"] or "ไม่ขอรับทุน",
        "portfolioFileName": row["portfolio_file_name"] or "-",
        "portfolioFileSize": row["portfolio_file_size"] or "-",
        "portfolioDataUrl": row["portfolio_data_url"] if "portfolio_data_url" in keys else "",
        "portfolioUrl": row["portfolio_url"] or "",
        "statement": row["statement"] or "",
        "submittedAt": row["submitted_at"],
        "stage": row["stage"],
        "reviewScore": row["review_score"] if "review_score" in keys else None,
        "reviewNote": row["review_note"] if "review_note" in keys else "",
        "reviewedBy": row["reviewed_by"] if "reviewed_by" in keys else "",
    }


def broadcast_event(event_type, payload):
    # Omit heavy base64 dataUrl from SSE broadcast to keep stream snappy
    slim = dict(payload)
    if "portfolioDataUrl" in slim and slim["portfolioDataUrl"]:
        slim["hasPortfolioFile"] = True
        slim["portfolioDataUrl"] = ""
    message = f"event: {event_type}\ndata: {json.dumps(slim, ensure_ascii=False)}\n\n"
    dead = []
    with sse_lock:
        for q in sse_clients:
            try:
                q.put_nowait(message)
            except queue.Full:
                dead.append(q)
        for q in dead:
            if q in sse_clients:
                sse_clients.remove(q)


class PhorjoHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def send_json(self, data, status=HTTPStatus.OK):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            return self.send_json({"ok": True, "database": "SQLite (Free Local DB)"})

        if path == "/api/applications":
            with get_db() as conn:
                rows = conn.execute("SELECT * FROM applications ORDER BY id DESC").fetchall()
            return self.send_json({"applications": [row_to_dict(r) for r in rows]})

        if path.startswith("/api/applications/"):
            key = path.split("/api/applications/", 1)[1].strip()
            with get_db() as conn:
                row = conn.execute(
                    "SELECT * FROM applications WHERE UPPER(app_id) = UPPER(?) OR citizen_id = ?",
                    (key, key),
                ).fetchone()
            if not row:
                return self.send_json({"error": "Not found"}, HTTPStatus.NOT_FOUND)
            return self.send_json({"application": row_to_dict(row)})

        if path == "/api/events":
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "text/event-stream; charset=utf-8")
            self.send_header("Connection", "keep-alive")
            self.send_header("X-Accel-Buffering", "no")
            self.end_headers()

            client_q = queue.Queue(maxsize=50)
            with sse_lock:
                sse_clients.append(client_q)
            try:
                self.wfile.write(b'event: connected\ndata: {"status":"live"}\n\n')
                self.wfile.flush()
                while True:
                    try:
                        msg = client_q.get(timeout=20)
                        self.wfile.write(msg.encode("utf-8"))
                        self.wfile.flush()
                    except queue.Empty:
                        self.wfile.write(b": keepalive\n\n")
                        self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, OSError):
                pass
            finally:
                with sse_lock:
                    if client_q in sse_clients:
                        sse_clients.remove(client_q)
            return

        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            data = json.loads(raw.decode("utf-8"))
        except Exception:
            return self.send_json({"error": "Invalid JSON body"}, HTTPStatus.BAD_REQUEST)

        # Student Sign Up
        if parsed.path == "/api/auth/signup":
            required = ["prefix", "fullName", "citizenId", "email", "phone", "school", "password"]
            if any(not str(data.get(k, "")).strip() for k in required):
                return self.send_json({"error": "กรุณากรอกข้อมูลการลงทะเบียนให้ครบถ้วน"}, HTTPStatus.BAD_REQUEST)
            citizen_id = "".join(ch for ch in str(data["citizenId"]) if ch.isdigit())
            if len(citizen_id) != 13:
                return self.send_json({"error": "เลขประจำตัวประชาชนต้องมี 13 หลัก"}, HTTPStatus.BAD_REQUEST)
            if len(str(data["password"])) < 6:
                return self.send_json({"error": "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"}, HTTPStatus.BAD_REQUEST)
            email = str(data["email"]).strip().lower()
            created_at = datetime.now().strftime("%d/%m/%Y %H:%M น.")
            try:
                with get_db() as conn:
                    conn.execute(
                        """
                        INSERT INTO users (prefix, full_name, citizen_id, email, phone, school, password_hash, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            data["prefix"],
                            data["fullName"].strip(),
                            citizen_id,
                            email,
                            data["phone"].strip(),
                            data["school"].strip(),
                            hash_password(str(data["password"])),
                            created_at,
                        ),
                    )
                    conn.commit()
            except sqlite3.IntegrityError:
                return self.send_json(
                    {"error": "เลขประจำตัวประชาชนหรืออีเมลนี้เคยลงทะเบียนแล้ว กรุณาเข้าสู่ระบบ"},
                    HTTPStatus.CONFLICT,
                )
            return self.send_json(
                {
                    "user": {
                        "prefix": data["prefix"],
                        "fullName": data["fullName"].strip(),
                        "citizenId": citizen_id,
                        "email": email,
                        "phone": data["phone"].strip(),
                        "school": data["school"].strip(),
                    }
                },
                HTTPStatus.CREATED,
            )

        # Unified Role-Based Login (checks Teacher accounts first, then Student accounts)
        if parsed.path == "/api/auth/login":
            identifier = str(data.get("identifier", "")).strip().lower()
            password = str(data.get("password", ""))
            with get_db() as conn:
                t_row = conn.execute(
                    "SELECT * FROM teachers WHERE LOWER(email) = ? OR LOWER(staff_code) = ?",
                    (identifier, identifier),
                ).fetchone()
                if t_row and verify_password(password, t_row["password_hash"]):
                    return self.send_json(
                        {
                            "role": "teacher",
                            "teacher": {
                                "staffCode": t_row["staff_code"],
                                "name": t_row["name"],
                                "role": t_row["role"],
                                "faculty": t_row["faculty"],
                                "email": t_row["email"],
                            },
                        }
                    )

                row = conn.execute(
                    "SELECT * FROM users WHERE LOWER(email) = ? OR citizen_id = ?",
                    (identifier, identifier),
                ).fetchone()
            if not row or not verify_password(password, row["password_hash"]):
                return self.send_json({"error": "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"}, HTTPStatus.UNAUTHORIZED)
            return self.send_json(
                {
                    "role": "student",
                    "user": {
                        "prefix": row["prefix"],
                        "fullName": row["full_name"],
                        "citizenId": row["citizen_id"],
                        "email": row["email"],
                        "phone": row["phone"],
                        "school": row["school"],
                    },
                }
            )

        # Teacher Login
        if parsed.path == "/api/auth/teacher-login":
            identifier = str(data.get("identifier", "")).strip().lower()
            password = str(data.get("password", ""))
            with get_db() as conn:
                row = conn.execute(
                    "SELECT * FROM teachers WHERE LOWER(email) = ? OR LOWER(staff_code) = ?",
                    (identifier, identifier),
                ).fetchone()
            if not row or not verify_password(password, row["password_hash"]):
                return self.send_json({"error": "อีเมล/รหัสบุคลากร หรือรหัสผ่านอาจารย์ไม่ถูกต้อง"}, HTTPStatus.UNAUTHORIZED)
            return self.send_json(
                {
                    "teacher": {
                        "staffCode": row["staff_code"],
                        "name": row["name"],
                        "role": row["role"],
                        "faculty": row["faculty"],
                        "email": row["email"],
                    }
                }
            )

        # Create Application
        if parsed.path != "/api/applications":
            return self.send_json({"error": "Endpoint not found"}, HTTPStatus.NOT_FOUND)

        required = ["round", "faculty", "major", "prefix", "fullName", "citizenId", "email", "phone", "gpax", "school"]
        missing = [k for k in required if not str(data.get(k, "")).strip()]
        if missing:
            return self.send_json({"error": f"Missing required fields: {', '.join(missing)}"}, HTTPStatus.BAD_REQUEST)

        submitted_at = data.get("submittedAt") or datetime.now().strftime("%d/%m/%Y %H:%M น.")
        portfolio_data_url = str(data.get("portfolioDataUrl", ""))
        if len(portfolio_data_url) > 7_000_000:
            portfolio_data_url = ""

        with get_db() as conn:
            app_id = None
            for _ in range(20):
                candidate = f"PJU70-{random.randint(10000, 99999)}"
                if not conn.execute("SELECT 1 FROM applications WHERE app_id = ?", (candidate,)).fetchone():
                    app_id = candidate
                    break
            conn.execute(
                """
                INSERT INTO applications (
                    app_id, round, faculty, major, prefix, full_name, citizen_id,
                    email, phone, gpax, school, scholarship, portfolio_file_name,
                    portfolio_file_size, portfolio_data_url, portfolio_url, statement,
                    submitted_at, stage
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
                """,
                (
                    app_id,
                    data["round"],
                    data["faculty"],
                    data["major"],
                    data["prefix"],
                    data["fullName"].strip(),
                    data["citizenId"].strip(),
                    data["email"].strip(),
                    data["phone"].strip(),
                    str(data["gpax"]).strip(),
                    data["school"].strip(),
                    data.get("scholarship", "ไม่ขอรับทุน"),
                    data.get("portfolioFileName", "แนบผ่านลิงก์ผลงานออนไลน์"),
                    data.get("portfolioFileSize", "-"),
                    portfolio_data_url,
                    data.get("portfolioUrl", ""),
                    data.get("statement", ""),
                    submitted_at,
                ),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM applications WHERE app_id = ?", (app_id,)).fetchone()

        record = row_to_dict(row)
        broadcast_event("application_created", record)
        return self.send_json({"application": record}, HTTPStatus.CREATED)

    def do_PATCH(self):
        parsed = urlparse(self.path)
        if not parsed.path.startswith("/api/applications/"):
            return self.send_json({"error": "Endpoint not found"}, HTTPStatus.NOT_FOUND)

        try:
            length = int(self.headers.get("Content-Length", "0"))
            data = json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            return self.send_json({"error": "Invalid JSON body"}, HTTPStatus.BAD_REQUEST)

        if parsed.path.endswith("/review") or parsed.path.endswith("/stage"):
            suffix = "/review" if parsed.path.endswith("/review") else "/stage"
            app_id = parsed.path[len("/api/applications/") : -len(suffix)].strip("/")
            stage = int(data.get("stage", 1))
            if stage < 1 or stage > 4:
                return self.send_json({"error": "Invalid stage (1-4)"}, HTTPStatus.BAD_REQUEST)

            review_score = data.get("reviewScore")
            if review_score is not None and str(review_score).strip() != "":
                review_score = max(0, min(100, int(review_score)))
            else:
                review_score = None

            review_note = str(data.get("reviewNote", "")).strip()
            reviewed_by = str(data.get("reviewedBy", "")).strip()

            with get_db() as conn:
                if suffix == "/review":
                    cur = conn.execute(
                        """
                        UPDATE applications
                        SET stage = ?, review_score = ?, review_note = ?, reviewed_by = ?
                        WHERE app_id = ?
                        """,
                        (stage, review_score, review_note, reviewed_by, app_id),
                    )
                else:
                    cur = conn.execute("UPDATE applications SET stage = ? WHERE app_id = ?", (stage, app_id))
                conn.commit()
                if cur.rowcount == 0:
                    return self.send_json({"error": "Application not found"}, HTTPStatus.NOT_FOUND)
                row = conn.execute("SELECT * FROM applications WHERE app_id = ?", (app_id,)).fetchone()

            record = row_to_dict(row)
            broadcast_event("application_updated", record)
            return self.send_json({"application": record})

        return self.send_json({"error": "Endpoint not found"}, HTTPStatus.NOT_FOUND)


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), PhorjoHandler)
    print(f"Phorjo University Multi-Page Server running at http://localhost:{PORT}")
    print(f"SQLite Database: {DB_PATH}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()
