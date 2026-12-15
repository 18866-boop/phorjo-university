-- =========================================================================
-- Phorjo University (มหาวิทยาลัยพ่อโจ) — Production Supabase Schema
-- Tables: pju_users, pju_teachers, pju_applications
-- Secure pgcrypto password hashing + RLS + Realtime
-- =========================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- 1. Student Accounts (No direct anon SELECT; accessed via pju_signup / pju_login)
CREATE TABLE IF NOT EXISTS public.pju_users (
  id BIGSERIAL PRIMARY KEY,
  prefix TEXT NOT NULL,
  full_name TEXT NOT NULL,
  citizen_id TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  school TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.pju_users ENABLE ROW LEVEL SECURITY;

-- 2. Teacher / Admissions Committee Accounts (No direct anon SELECT)
CREATE TABLE IF NOT EXISTS public.pju_teachers (
  id BIGSERIAL PRIMARY KEY,
  staff_code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  faculty TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.pju_teachers ENABLE ROW LEVEL SECURITY;

INSERT INTO public.pju_teachers (staff_code, name, role, faculty, email, password_hash)
VALUES
  ('TCH-001', 'อ.ชญานิศ โค้ดสร้างสรรค์', 'กรรมการตรวจพอร์ตโฟลิโอ', 'คณะวิทยาศาสตร์และเทคโนโลยีดิจิทัล', 'teacher@pju.ac.th', extensions.crypt('teacher123', extensions.gen_salt('bf'))),
  ('ADM-001', 'คุณพัชรี ยินดีต้อนรับ', 'หัวหน้างานรับสมัครนักศึกษา (TCAS)', 'สำนักบริหารและพัฒนาวิชาการ', 'admission@pju.ac.th', extensions.crypt('admin123', extensions.gen_salt('bf'))),
  ('DEAN-001', 'รศ.ดร.กนกพร ศรีล้านนา', 'คณบดีคณะเกษตรนวัตกรรมและอาหาร', 'คณะเกษตรนวัตกรรมและอาหาร', 'dean.agro@pju.ac.th', extensions.crypt('dean123', extensions.gen_salt('bf')))
ON CONFLICT (email) DO NOTHING;

-- 3. Applications Table
CREATE TABLE IF NOT EXISTS public.pju_applications (
  id BIGSERIAL PRIMARY KEY,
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
  scholarship TEXT DEFAULT 'ไม่ขอรับทุน',
  portfolio_file_name TEXT DEFAULT '-',
  portfolio_file_size TEXT DEFAULT '-',
  portfolio_data_url TEXT DEFAULT '',
  portfolio_url TEXT DEFAULT '',
  statement TEXT DEFAULT '',
  submitted_at TEXT NOT NULL,
  stage INTEGER NOT NULL DEFAULT 1 CHECK (stage BETWEEN 1 AND 4),
  review_score INTEGER CHECK (review_score IS NULL OR (review_score BETWEEN 0 AND 100)),
  review_note TEXT DEFAULT '',
  reviewed_by TEXT DEFAULT '',
  interview_date TEXT DEFAULT '',
  interview_location TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_pju_applications_citizen_id ON public.pju_applications (citizen_id);
CREATE INDEX IF NOT EXISTS idx_pju_applications_stage ON public.pju_applications (stage);

ALTER TABLE public.pju_applications ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON public.pju_applications TO anon, authenticated;
GRANT USAGE, SELECT ON SEQUENCE public.pju_applications_id_seq TO anon, authenticated;

DROP POLICY IF EXISTS "pju_apps_select" ON public.pju_applications;
CREATE POLICY "pju_apps_select"
  ON public.pju_applications FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "pju_apps_insert" ON public.pju_applications;
CREATE POLICY "pju_apps_insert"
  ON public.pju_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (char_length(citizen_id) = 13 AND char_length(app_id) >= 6);

DROP POLICY IF EXISTS "pju_apps_update" ON public.pju_applications;
CREATE POLICY "pju_apps_update"
  ON public.pju_applications FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (stage BETWEEN 1 AND 4);

-- 4. Auth RPC Functions (Verify credentials without exposing password hashes)
CREATE OR REPLACE FUNCTION public.pju_signup(
  p_prefix TEXT,
  p_full_name TEXT,
  p_citizen_id TEXT,
  p_email TEXT,
  p_phone TEXT,
  p_school TEXT,
  p_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_clean_cid TEXT;
  v_clean_email TEXT;
BEGIN
  v_clean_cid := regexp_replace(coalesce(p_citizen_id, ''), '[^0-9]', '', 'g');
  v_clean_email := lower(trim(coalesce(p_email, '')));

  IF char_length(v_clean_cid) <> 13 THEN
    RETURN jsonb_build_object('error', 'เลขประจำตัวประชาชนต้องมี 13 หลัก');
  END IF;
  IF char_length(coalesce(p_password, '')) < 6 THEN
    RETURN jsonb_build_object('error', 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
  END IF;

  INSERT INTO public.pju_users (prefix, full_name, citizen_id, email, phone, school, password_hash)
  VALUES (
    p_prefix,
    trim(p_full_name),
    v_clean_cid,
    v_clean_email,
    trim(p_phone),
    trim(p_school),
    extensions.crypt(p_password, extensions.gen_salt('bf'))
  );

  RETURN jsonb_build_object(
    'role', 'student',
    'user', jsonb_build_object(
      'prefix', p_prefix,
      'fullName', trim(p_full_name),
      'citizenId', v_clean_cid,
      'email', v_clean_email,
      'phone', trim(p_phone),
      'school', trim(p_school)
    )
  );
EXCEPTION WHEN unique_violation THEN
  RETURN jsonb_build_object('error', 'เลขประจำตัวประชาชนหรืออีเมลนี้เคยลงทะเบียนแล้ว กรุณาเข้าสู่ระบบ');
END;
$$;

CREATE OR REPLACE FUNCTION public.pju_login(
  p_identifier TEXT,
  p_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_id TEXT;
  v_teacher RECORD;
  v_user RECORD;
BEGIN
  v_id := lower(trim(coalesce(p_identifier, '')));

  SELECT * INTO v_teacher
  FROM public.pju_teachers
  WHERE lower(email) = v_id OR lower(staff_code) = v_id
  LIMIT 1;

  IF FOUND AND v_teacher.password_hash = extensions.crypt(p_password, v_teacher.password_hash) THEN
    RETURN jsonb_build_object(
      'role', 'teacher',
      'teacher', jsonb_build_object(
        'staffCode', v_teacher.staff_code,
        'name', v_teacher.name,
        'role', v_teacher.role,
        'faculty', v_teacher.faculty,
        'email', v_teacher.email
      )
    );
  END IF;

  SELECT * INTO v_user
  FROM public.pju_users
  WHERE lower(email) = v_id OR citizen_id = v_id
  LIMIT 1;

  IF FOUND AND v_user.password_hash = extensions.crypt(p_password, v_user.password_hash) THEN
    RETURN jsonb_build_object(
      'role', 'student',
      'user', jsonb_build_object(
        'prefix', v_user.prefix,
        'fullName', v_user.full_name,
        'citizenId', v_user.citizen_id,
        'email', v_user.email,
        'phone', v_user.phone,
        'school', v_user.school
      )
    );
  END IF;

  RETURN jsonb_build_object('error', 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
END;
$$;

GRANT EXECUTE ON FUNCTION public.pju_signup(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.pju_login(TEXT, TEXT) TO anon, authenticated;

-- 5. Enable Supabase Realtime on pju_applications
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'pju_applications'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.pju_applications;
  END IF;
END $$;
