-- =========================================================================
-- Phorjo University (มหาวิทยาลัยพ่อโจ) — Free Cloud Database Schema (Supabase)
-- นำไปวางใน Supabase SQL Editor (Free Tier) ได้ทันทีเมื่อต้องการ Deploy ออนไลน์
-- =========================================================================

CREATE TABLE IF NOT EXISTS public.applications (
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
  portfolio_url TEXT DEFAULT '',
  statement TEXT DEFAULT '',
  submitted_at TEXT NOT NULL,
  stage INTEGER NOT NULL DEFAULT 1 CHECK (stage BETWEEN 1 AND 4),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- เปิด Row Level Security และตั้ง Policy เบื้องต้นสำหรับการสมัครออนไลน์
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert applications"
  ON public.applications FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public read applications"
  ON public.applications FOR SELECT
  USING (true);

-- เปิดใช้งาน Realtime บนตาราง applications
ALTER PUBLICATION supabase_realtime ADD TABLE public.applications;
