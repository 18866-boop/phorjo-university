/* =========================================================================
   Phorjo University (มหาวิทยาลัยพ่อโจ) — Multi-Page Portal Script
   Supports: home, faculties, personnel, admission, teacher
   Works with SQLite Realtime API (server.py) AND GitHub Pages (localStorage)
   ========================================================================= */

const FACULTIES = [
  {
    id: 'agro',
    code: 'AGRO',
    icon: '🌱',
    category: 'เกษตรและสิ่งแวดล้อม',
    name: 'คณะเกษตรนวัตกรรมและอาหาร',
    nameEn: 'Faculty of Agro-Innovation & Food',
    tuition: '14,500 บาท / เทอม',
    majors: [
      'เกษตรแม่นยำและสมาร์ทฟาร์ม (วท.บ.)',
      'พืชสวนและการปรับปรุงพันธุ์พืช (วท.บ.)',
      'วิทยาศาสตร์และนวัตกรรมอาหาร (วท.บ.)',
      'เกษตรอินทรีย์และการจัดการฟาร์มยั่งยืน (วท.บ.)'
    ]
  },
  {
    id: 'scitech',
    code: 'SCI-DIGI',
    icon: '💻',
    category: 'เทคโนโลยีและวิศวกรรม',
    name: 'คณะวิทยาศาสตร์และเทคโนโลยีดิจิทัล',
    nameEn: 'Faculty of Science & Digital Technology',
    tuition: '16,000 บาท / เทอม',
    majors: [
      'วิทยาการคอมพิวเตอร์และปัญญาประดิษฐ์ (วท.บ.)',
      'เทคโนโลยีสารสนเทศและนวัตกรรมดิจิทัล (วท.บ.)',
      'วิทยาการข้อมูลและการวิเคราะห์ธุรกิจ (วท.บ.)',
      'เทคโนโลยีชีวภาพสมัยใหม่ (วท.บ.)'
    ]
  },
  {
    id: 'eng',
    code: 'ENG',
    icon: '⚙️',
    category: 'เทคโนโลยีและวิศวกรรม',
    name: 'คณะวิศวกรรมศาสตร์และอุตสาหกรรมเกษตร',
    nameEn: 'Faculty of Engineering & Agro-Industry',
    tuition: '17,500 บาท / เทอม',
    majors: [
      'วิศวกรรมเกษตรและหุ่นยนต์ฟาร์ม (วศ.บ.)',
      'วิศวกรรมอาหารและกระบวนการผลิต (วศ.บ.)',
      'วิศวกรรมพลังงานและระบบอัตโนมัติ (วศ.บ.)',
      'วิศวกรรมโยธาและสิ่งแวดล้อมสีเขียว (วศ.บ.)'
    ]
  },
  {
    id: 'bus',
    code: 'BBA',
    icon: '📊',
    category: 'บริหารและการออกแบบ',
    name: 'คณะบริหารธุรกิจและการประกอบการ',
    nameEn: 'Faculty of Business & Entrepreneurship',
    tuition: '14,000 บาท / เทอม',
    majors: [
      'การจัดการธุรกิจเกษตรและสตาร์ทอัพ (บธ.บ.)',
      'การตลาดดิจิทัลและอีคอมเมิร์ซ (บธ.บ.)',
      'การบัญชีและเทคโนโลยีทางการเงิน (บช.บ.)',
      'การจัดการโลจิสติกส์และซัพพลายเชน (บธ.บ.)'
    ]
  },
  {
    id: 'arch',
    code: 'ARCH',
    icon: '🏛️',
    category: 'บริหารและการออกแบบ',
    name: 'คณะสถาปัตยกรรมศาสตร์และการออกแบบภูมิทัศน์',
    nameEn: 'Faculty of Architecture & Landscape Design',
    tuition: '18,000 บาท / เทอม',
    majors: [
      'ภูมิสถาปัตยกรรมเพื่อความยั่งยืน (ภ.สถ.บ.)',
      'สถาปัตยกรรมสีเขียวและชุมชน (สถ.บ.)',
      'การออกแบบผลิตภัณฑ์และบรรจุภัณฑ์ (ศป.บ.)'
    ]
  },
  {
    id: 'animal',
    code: 'ANIMAL',
    icon: '🐄',
    category: 'เกษตรและสิ่งแวดล้อม',
    name: 'คณะสัตวศาสตร์และเทคโนโลยีการประมง',
    nameEn: 'Faculty of Animal Science & Fisheries',
    tuition: '15,000 บาท / เทอม',
    majors: [
      'สัตวศาสตร์และเทคโนโลยีปศุสัตว์อัจฉริยะ (วท.บ.)',
      'เทคโนโลยีการประมงและเพาะเลี้ยงสัตว์น้ำ (วท.บ.)',
      'วิทยาศาสตร์การดูแลสัตว์เลี้ยงและธุรกิจสัตว์ (วท.บ.)'
    ]
  },
  {
    id: 'arts',
    code: 'ARTS',
    icon: '🌏',
    category: 'บริหารและการออกแบบ',
    name: 'คณะศิลปศาสตร์และการท่องเที่ยวเชิงนิเวศ',
    nameEn: 'Faculty of Liberal Arts & Eco-Tourism',
    tuition: '13,500 บาท / เทอม',
    majors: [
      'การจัดการการท่องเที่ยวเชิงนิเวศและเกษตร (ศศ.บ.)',
      'ภาษาอังกฤษเพื่อการสื่อสารสากล (ศศ.บ.)',
      'นิเทศศาสตร์ดิจิทัลและสื่อสร้างสรรค์ (นศ.บ.)'
    ]
  },
  {
    id: 'med',
    code: 'MED',
    icon: '',
    category: 'แพทยศาสตร์และวิทยาศาสตร์สุขภาพ',
    name: 'คณะแพทยศาสตร์และวิทยาศาสตร์สุขภาพ',
    nameEn: 'Faculty of Medicine & Health Sciences',
    tuition: '28,000 บาท / เทอม',
    majors: [
      'แพทยศาสตรบัณฑิต (พ.บ.)',
      'วิทยาศาสตร์การแพทย์และสาธารณสุข (วท.บ.)',
      'เทคนิคการแพทย์และนวัตกรรมสุขภาพ (วท.บ.)'
    ]
  },
  {
    id: 'energy',
    code: 'ENERGY',
    icon: '☀️',
    category: 'เกษตรและสิ่งแวดล้อม',
    name: 'วิทยาลัยพลังงานทดแทนและสิ่งแวดล้อม',
    nameEn: 'College of Renewable Energy & Environment',
    tuition: '16,500 บาท / เทอม',
    majors: [
      'เทคโนโลยีพลังงานแสงอาทิตย์และชีวมวล (วท.บ.)',
      'การจัดการคาร์บอนเครดิตและสิ่งแวดล้อม (วท.บ.)',
      'นวัตกรรมเมืองสีเขียวและเศรษฐกิจหมุนเวียน (วท.บ.)'
    ]
  }
];

const PERSONNEL = [
  {
    id: 'p1', initials: 'พจ', color: 'linear-gradient(135deg, #3b0764, #6d28d9)',
    name: 'ศ.ดร.พ่อโจ ภักดีเกษตร', role: 'อธิการบดีมหาวิทยาลัยพ่อโจ', dept: 'คณะผู้บริหาร',
    expertise: 'นโยบายเกษตรยั่งยืน การบริหารอุดมศึกษา และนวัตกรรมสีเขียว',
    education: 'Ph.D. in Agricultural Systems, Kyoto University, Japan',
    email: 'president@pju.ac.th', office: 'อาคารสำนักงานอธิการบดี ชั้น 5 ห้อง 501',
    bio: 'ผู้ริเริ่มก่อตั้งมหาวิทยาลัยพ่อโจด้วยวิสัยทัศน์สร้างมหาวิทยาลัยนักปฏิบัติที่ทันสมัย ผสมผสานภูมิปัญญาเกษตรไทยกับเทคโนโลยีโลกยุคใหม่'
  },
  {
    id: 'p2', initials: 'วพ', color: 'linear-gradient(135deg, #4c1d95, #7c3aed)',
    name: 'รศ.ดร.วิภาดา พัฒนากูล', role: 'รองอธิการบดีฝ่ายวิชาการและรับสมัคร', dept: 'คณะผู้บริหาร',
    expertise: 'การพัฒนาหลักสูตรยุคใหม่ ระบบ TCAS และการเรียนรู้เชิงปฏิบัติ',
    education: 'Ph.D. in Higher Education Innovation, University of Melbourne',
    email: 'academic@pju.ac.th', office: 'อาคารอำนวยการ ชั้น 3 ห้อง 304',
    bio: 'ดูแลมาตรฐานหลักสูตรทั้ง 8 คณะ และกำกับดูแลระบบการรับสมัครนักศึกษา TCAS เพื่อเปิดโอกาสทางการศึกษาอย่างเท่าเทียม'
  },
  {
    id: 'p3', initials: 'สช', color: 'linear-gradient(135deg, #581c87, #8b5cf6)',
    name: 'ผศ.ดร.สมชาย ใจสะอาด', role: 'รองอธิการบดีฝ่ายวิจัยและนวัตกรรมสีเขียว', dept: 'คณะผู้บริหาร',
    expertise: 'เกษตรแม่นยำ IoT ในแปลงปลูก และเศรษฐกิจชีวภาพหมุนเวียน',
    education: 'Ph.D. in Precision Agriculture, Wageningen University, Netherlands',
    email: 'research@pju.ac.th', office: 'อาคารศูนย์นวัตกรรมพ่อโจ ชั้น 2',
    bio: 'ผู้นำโครงการ Smart Farm 1,200 ไร่ และผลักดันงานวิจัยของนักศึกษาสู่สตาร์ทอัพเกษตรจริง'
  },
  {
    id: 'p4', initials: 'กน', color: 'linear-gradient(135deg, #5b21b6, #9333ea)',
    name: 'รศ.ดร.กนกพร ศรีล้านนา', role: 'คณบดีคณะเกษตรนวัตกรรมและอาหาร', dept: 'เกษตรนวัตกรรม',
    expertise: 'การปรับปรุงพันธุ์พืชเมืองหนาว และเทคโนโลยีแปรรูปอาหารฟังก์ชัน',
    education: 'Ph.D. in Plant Science, UC Davis, USA',
    email: 'dean.agro@pju.ac.th', office: 'อาคารเกษตรนวัตกรรม ห้อง 201',
    bio: 'นักวิจัยดีเด่นด้านพืชเศรษฐกิจภาคเหนือ ที่ปรึกษาโครงการโรงเรือนอัจฉริยะและห้องแล็บอาหารปลอดภัย'
  },
  {
    id: 'p5', initials: 'ธน', color: 'linear-gradient(135deg, #312e81, #6366f1)',
    name: 'ผศ.ดร.ธนกฤต เทพดิจิทัล', role: 'คณบดีคณะวิทยาศาสตร์และเทคโนโลยีดิจิทัล', dept: 'วิทย์-ดิจิทัล',
    expertise: 'Artificial Intelligence, Computer Vision และ Data Science',
    education: 'Ph.D. in Computer Science, Imperial College London',
    email: 'thanakrit@pju.ac.th', office: 'อาคารเทคโนโลยีดิจิทัล ชั้น 4 ห้อง 402',
    bio: 'ผู้พัฒนาแพลตฟอร์ม AI วิเคราะห์โรคพืชและอาจารย์ที่ปรึกษาชมรมเขียนโปรแกรมและ Hackathon ของมหาวิทยาลัย'
  },
  {
    id: 'p6', initials: 'ปว', color: 'linear-gradient(135deg, #6b21a8, #a855f7)',
    name: 'รศ.ดร.ปวีณ วิศวกรรักษ์', role: 'คณบดีคณะวิศวกรรมศาสตร์และอุตสาหกรรมเกษตร', dept: 'วิศวกรรมศาสตร์',
    expertise: 'หุ่นยนต์เกษตรอัตโนมัติ โดรนพ่นสารแม่นยำ และระบบควบคุมอัจฉริยะ',
    education: 'Ph.D. in Robotics Engineering, Tokyo Institute of Technology',
    email: 'paween@pju.ac.th', office: 'อาคารปฏิบัติการวิศวกรรม ห้อง 105',
    bio: 'โค้ชทีมนักศึกษาพ่อโจเจ้าของรางวัลชนะเลิศโดรนเกษตรอัตโนมัติระดับอาเซียน'
  },
  {
    id: 'p7', initials: 'นภ', color: 'linear-gradient(135deg, #701a75, #a21caf)',
    name: 'ผศ.ดร.นภัสสร การค้าเจริญ', role: 'คณบดีคณะบริหารธุรกิจและการประกอบการ', dept: 'บริหารธุรกิจ',
    expertise: 'สตาร์ทอัพเกษตร การตลาดดิจิทัล และการสร้างแบรนด์ชุมชนสู่ตลาดโลก',
    education: 'Ph.D. in Business Administration, Chulalongkorn University',
    email: 'napassorn@pju.ac.th', office: 'อาคารบริหารธุรกิจ ชั้น 3 ห้อง 301',
    bio: 'ผลักดันโครงการ Phorjo Startup Incubator ช่วยให้นักศึกษาสร้างธุรกิจจริงตั้งแต่ยังเรียนไม่จบ'
  },
  {
    id: 'p8', initials: 'อภ', color: 'linear-gradient(135deg, #4338ca, #7c3aed)',
    name: 'อ.ดร.อภิวัฒน์ ปฐพีรักษ์', role: 'อาจารย์ประจำสาขาเกษตรแม่นยำและสมาร์ทฟาร์ม', dept: 'เกษตรนวัตกรรม',
    expertise: 'ระบบน้ำอัจฉริยะ Hydroponics และเซนเซอร์วิเคราะห์ดิน',
    education: 'ปร.ด. เกษตรศาสตร์, มหาวิทยาลัยเกษตรศาสตร์',
    email: 'apiwat@pju.ac.th', office: 'ศูนย์เรียนรู้โรงเรือนอัจฉริยะ ห้อง 102',
    bio: 'อาจารย์สายลงมือปฏิบัติที่พานักศึกษาสร้างโรงเรือนควบคุมผ่านมือถือด้วยงบประมาณที่เกษตรกรจับต้องได้'
  },
  {
    id: 'p9', initials: 'ชญ', color: 'linear-gradient(135deg, #3b0764, #7e22ce)',
    name: 'อ.ชญานิศ โค้ดสร้างสรรค์', role: 'อาจารย์ประจำสาขาวิทยาการคอมพิวเตอร์และ AI', dept: 'วิทย์-ดิจิทัล',
    expertise: 'Full-Stack Web Development, UX/UI Design และ Cloud Systems',
    education: 'วท.ม. วิทยาการคอมพิวเตอร์, มหาวิทยาลัยเชียงใหม่',
    email: 'teacher@pju.ac.th', office: 'อาคารเทคโนโลยีดิจิทัล ชั้น 3 ห้อง 310',
    bio: 'กรรมการตรวจพอร์ตโฟลิโอและอาจารย์ผู้ดูแลรายวิชาพัฒนาเว็บและแอปพลิเคชัน'
  },
  {
    id: 'p10', initials: 'กษ', color: 'linear-gradient(135deg, #4c1d95, #9333ea)',
    name: 'ผศ.กษิดิศ กลไกนวัตกรรม', role: 'หัวหน้าสาขาวิศวกรรมพลังงานและระบบอัตโนมัติ', dept: 'วิศวกรรมศาสตร์',
    expertise: 'โซลาร์เซลล์เพื่อการเกษตร Microgrid และระบบประหยัดพลังงาน',
    education: 'วศ.ม. วิศวกรรมไฟฟ้า, มจธ.',
    email: 'kasidit@pju.ac.th', office: 'อาคารปฏิบัติการวิศวกรรม ห้อง 208',
    bio: 'เชี่ยวชาญการออกแบบระบบพลังงานสะอาดสำหรับฟาร์มและชุมชนต้นแบบปลอดคาร์บอน'
  },
  {
    id: 'p11', initials: 'มธ', color: 'linear-gradient(135deg, #581c87, #a855f7)',
    name: 'อ.เมธาวี การตลาดใหม่', role: 'อาจารย์ประจำสาขาการตลาดดิจิทัลและอีคอมเมิร์ซ', dept: 'บริหารธุรกิจ',
    expertise: 'Content Marketing, Live Commerce และ Digital Branding',
    education: 'บธ.ม. การตลาด, มหาวิทยาลัยธรรมศาสตร์',
    email: 'methawee@pju.ac.th', office: 'อาคารบริหารธุรกิจ ชั้น 2 ห้อง 212',
    bio: 'ที่ปรึกษาด้านการขายออนไลน์และปั้นแบรนด์สินค้าเกษตรอินทรีย์ของนักศึกษาพ่อโจ'
  },
  {
    id: 'p12', initials: 'พช', color: 'linear-gradient(135deg, #2b0c4e, #7c3aed)',
    name: 'คุณพัชรี ยินดีต้อนรับ', role: 'หัวหน้างานรับสมัครนักศึกษาและแนะแนว (TCAS)', dept: 'งานรับสมัครและทะเบียน',
    expertise: 'การยื่นพอร์ต TCAS 70 การเทียบโอนหน่วยกิต และทุนการศึกษา',
    education: 'ศศ.ม. การบริหารการศึกษา, มหาวิทยาลัยเชียงใหม่',
    email: 'admission@pju.ac.th', office: 'สำนักบริหารและพัฒนาวิชาการ ชั้น 1 เคาน์เตอร์รับสมัคร',
    bio: 'พร้อมตอบทุกคำถามเรื่องเกณฑ์การรับสมัคร การจัดทำแฟ้มสะสมผลงาน และการขอรับทุนการศึกษาของมหาวิทยาลัยพ่อโจ'
  }
];

const STORAGE_KEY = 'pju_tcas70_applications_v2';
const AUTH_SESSION_KEY = 'pju_auth_session_v2';
const TEACHER_SESSION_KEY = 'pju_teacher_session_v2';
const LOCAL_USERS_KEY = 'pju_local_users_v2';

// Supabase Cloud Configuration (Publishable Key — safe for public frontend)
const SUPABASE_URL = 'https://larmillptpbkazbwjibl.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_oBiMj1eCksAuFQp99gS_8A_qDjLUDFW';
let sbClient = null;
let useSupabase = false;

function initSupabaseClient() {
  if (sbClient) return sbClient;
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  }
  return sbClient;
}

function mapSupabaseRow(row) {
  return {
    appId: row.app_id,
    round: row.round,
    faculty: row.faculty,
    major: row.major,
    prefix: row.prefix,
    fullName: row.full_name,
    citizenId: row.citizen_id,
    email: row.email,
    phone: row.phone,
    gpax: row.gpax,
    school: row.school,
    scholarship: row.scholarship || 'ไม่ขอรับทุน',
    portfolioFileName: row.portfolio_file_name || '-',
    portfolioFileSize: row.portfolio_file_size || '-',
    portfolioDataUrl: row.portfolio_data_url || '',
    portfolioUrl: row.portfolio_url || '',
    statement: row.statement || '',
    submittedAt: row.submitted_at,
    stage: Number(row.stage || 1),
    reviewScore: row.review_score !== undefined ? row.review_score : null,
    reviewNote: row.review_note || '',
    reviewedBy: row.reviewed_by || '',
    interviewDate: row.interview_date || '',
    interviewLocation: row.interview_location || ''
  };
}

const LOCAL_TEACHERS = [
  {
    staffCode: 'PJU-000',
    citizenId: '1509900000001',
    name: 'ศ.ดร.พ่อโจ ภักดีเกษตร',
    role: 'อธิการบดี / ประธานกรรมการรับสมัคร',
    faculty: 'สำนักงานอธิการบดี มหาวิทยาลัยพ่อโจ',
    email: 'president@pju.ac.th',
    password: 'pju2570'
  },
  {
    staffCode: 'TCH-001',
    citizenId: '1509900000002',
    name: 'อ.ชญานิศ โค้ดสร้างสรรค์',
    role: 'กรรมการตรวจพอร์ตโฟลิโอ',
    faculty: 'คณะวิทยาศาสตร์และเทคโนโลยีดิจิทัล',
    email: 'teacher@pju.ac.th',
    password: 'teacher123'
  },
  {
    staffCode: 'ADM-001',
    citizenId: '1509900000003',
    name: 'คุณพัชรี ยินดีต้อนรับ',
    role: 'หัวหน้างานรับสมัครนักศึกษา (TCAS)',
    faculty: 'สำนักบริหารและพัฒนาวิชาการ',
    email: 'admission@pju.ac.th',
    password: 'admin123'
  },
  {
    staffCode: 'DEAN-001',
    citizenId: '1509900000004',
    name: 'รศ.ดร.กนกพร ศรีล้านนา',
    role: 'คณบดีคณะเกษตรนวัตกรรมและอาหาร',
    faculty: 'คณะเกษตรนวัตกรรมและอาหาร',
    email: 'dean.agro@pju.ac.th',
    password: 'dean123'
  }
];

const STAGE_LABELS = {
  1: '1. ส่งใบสมัครแล้ว',
  2: '2. กำลังตรวจพอร์ต',
  3: '3. ประกาศสิทธิ์สัมภาษณ์',
  4: '4. ยืนยันสิทธิ์เข้าศึกษา'
};

let selectedPortfolioFile = null;
let selectedPortfolioDataUrl = '';
let cachedApplications = [];
let apiAvailable = false;
let currentUser = null;
let currentTeacher = null;

// =========================================================================
// Page-Aware Bootstrap
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initHeaderEffects();
  const page = document.body.getAttribute('data-page') || 'home';

  if (page === 'faculties') {
    renderFaculties('all');
    initFacultyFilters();
  }

  if (page === 'personnel') {
    renderPersonnel();
    initPersonnelControls();
    initModalClose('personnelModal', 'closePersonnelModal');
  }

  if (page === 'admission') {
    initAuthSystem();
    initTeacherControls();
    initResultsBoardControls();
    initAdmissionForm();
    initPortalTabs();
    initModalClose('authModal', 'closeAuthModal');
    initModalClose('receiptModal', 'closeReceiptModal');
    initModalClose('reviewModal', 'closeReviewModal');
    initRealtimeDatabase().then(() => {
      const params = new URLSearchParams(window.location.search);
      const preFaculty = params.get('faculty');
      const tab = params.get('tab');
      if ((tab === 'track' || tab === 'results') && !currentTeacher) switchPortalTab(tab);
      if (preFaculty) {
        const facSelect = document.getElementById('appFaculty');
        if (facSelect) {
          facSelect.value = preFaculty;
          facSelect.dispatchEvent(new Event('change'));
        }
      }
    });
  }

  if (page === 'reveal') {
    initRevealPage();
  }
});

// =========================================================================
// Header & Mobile Navigation
// =========================================================================
function initHeaderEffects() {
  const header = document.getElementById('siteHeader');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  });

  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }
}

function initModalClose(modalId, closeBtnId) {
  const modal = document.getElementById(modalId);
  const closeBtn = document.getElementById(closeBtnId);
  if (!modal) return;
  closeBtn?.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.add('hidden');
  });
}

// =========================================================================
// Faculties Page
// =========================================================================
function renderFaculties(category) {
  const grid = document.getElementById('facultyGrid');
  if (!grid) return;
  const filtered = category === 'all' ? FACULTIES : FACULTIES.filter((f) => f.category === category);

  grid.innerHTML = filtered.map((fac, idx) => `
    <article class="faculty-card">
      <div>
        <div class="faculty-top">
          <span class="faculty-code">${fac.code}</span>
          <span class="faculty-num">0${idx + 1}</span>
        </div>
        <h3>${fac.name}</h3>
        <div class="faculty-en">${fac.nameEn}</div>
        <ul class="faculty-majors">
          ${fac.majors.map((m) => `<li>${m}</li>`).join('')}
        </ul>
      </div>
      <div class="faculty-meta">
        <div class="faculty-tuition">
          ค่าบำรุงการศึกษา
          <strong>${fac.tuition}</strong>
        </div>
        <a href="admission.html?faculty=${encodeURIComponent(fac.name)}" class="btn-apply-faculty">
          สมัครคณะนี้
        </a>
      </div>
    </article>
  `).join('');
}

function initFacultyFilters() {
  const container = document.getElementById('facultyLevelFilters');
  if (!container) return;
  container.querySelectorAll('.pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      container.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderFaculties(pill.getAttribute('data-level'));
    });
  });
}

// =========================================================================
// Personnel Page
// =========================================================================
let currentDeptFilter = 'all';
let currentPersonnelQuery = '';

function renderPersonnel() {
  const grid = document.getElementById('personnelGrid');
  const emptyEl = document.getElementById('personnelEmpty');
  if (!grid) return;
  const q = currentPersonnelQuery.trim().toLowerCase();

  const filtered = PERSONNEL.filter((p) => {
    const matchDept = currentDeptFilter === 'all' || p.dept === currentDeptFilter;
    const matchQuery = !q ||
      p.name.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.dept.toLowerCase().includes(q) ||
      p.expertise.toLowerCase().includes(q);
    return matchDept && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyEl?.classList.remove('hidden');
    return;
  }

  emptyEl?.classList.add('hidden');
  grid.innerHTML = filtered.map((p) => `
    <article class="person-card">
      <div class="person-avatar person-avatar-photo" style="background: ${p.color};">
        <img src="assets/staff/${p.id}.svg" alt="${p.name}" loading="lazy" />
      </div>
      <span class="person-dept-badge">${p.dept}</span>
      <h3>${p.name}</h3>
      <div class="person-role">${p.role}</div>
      <p class="person-expertise">${p.expertise}</p>
      <button type="button" class="btn-person-detail" data-person-id="${p.id}">
        ดูประวัติและช่องทางติดต่อ
      </button>
    </article>
  `).join('');

  grid.querySelectorAll('[data-person-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const person = PERSONNEL.find((item) => item.id === btn.getAttribute('data-person-id'));
      if (person) openPersonnelModal(person);
    });
  });
}

function initPersonnelControls() {
  const searchInput = document.getElementById('personnelSearch');
  const deptContainer = document.getElementById('personnelDeptFilters');
  searchInput?.addEventListener('input', (e) => {
    currentPersonnelQuery = e.target.value;
    renderPersonnel();
  });
  deptContainer?.querySelectorAll('.pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      deptContainer.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      currentDeptFilter = pill.getAttribute('data-dept');
      renderPersonnel();
    });
  });
}

function openPersonnelModal(person) {
  const modal = document.getElementById('personnelModal');
  const body = document.getElementById('personnelModalBody');
  body.innerHTML = `
    <div class="modal-person-head">
      <div class="person-avatar person-avatar-photo" style="background: ${person.color}; margin-bottom: 0; width: 84px; height: 84px; flex-shrink: 0;">
        <img src="assets/staff/${person.id}.svg" alt="${person.name}" />
      </div>
      <div>
        <span class="person-dept-badge">${person.dept}</span>
        <h3 id="modalPersonName" style="font-family: var(--font-heading); font-size: 1.2rem; color: var(--green-900); margin-top: 4px;">
          ${person.name}
        </h3>
        <div style="color: var(--gold-600); font-weight: 600; font-size: 0.9rem;">${person.role}</div>
      </div>
    </div>
    <p style="font-size: 0.93rem; color: var(--ink-700); line-height: 1.65;">${person.bio}</p>
    <ul class="modal-info-list">
      <li><strong>ความเชี่ยวชาญ:</strong> ${person.expertise}</li>
      <li><strong>วุฒิการศึกษา:</strong> ${person.education}</li>
      <li><strong>อีเมลติดต่อ:</strong> <a href="mailto:${person.email}" style="color: var(--green-700); text-decoration: underline;">${person.email}</a></li>
      <li><strong>ห้องทำงาน:</strong> ${person.office}</li>
    </ul>
  `;
  modal.classList.remove('hidden');
}

// =========================================================================
// Admission Page: Student Auth (SWU-Style)
// =========================================================================
function initAuthSystem() {
  try {
    const savedStudent = localStorage.getItem(AUTH_SESSION_KEY);
    if (savedStudent) currentUser = JSON.parse(savedStudent);
    const savedTeacher = localStorage.getItem(TEACHER_SESSION_KEY);
    if (savedTeacher) currentTeacher = JSON.parse(savedTeacher);
  } catch {}
  syncAuthUI();

  document.getElementById('headerAuthBtn')?.addEventListener('click', () => openAuthModal('login'));
  document.querySelectorAll('[data-open-auth]').forEach((btn) => {
    btn.addEventListener('click', () => openAuthModal(btn.getAttribute('data-open-auth')));
  });
  document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    tab.addEventListener('click', () => switchAuthTab(tab.getAttribute('data-auth-tab')));
  });

  document.getElementById('openForgotBtn')?.addEventListener('click', () => switchAuthTab('reset'));
  document.getElementById('backToLoginBtn')?.addEventListener('click', () => switchAuthTab('login'));

  document.getElementById('resetPasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('resetErrorMsg');
    const okEl = document.getElementById('resetSuccessMsg');
    errEl.classList.add('hidden');
    okEl.classList.add('hidden');

    const citizenId = document.getElementById('rpCitizenId').value.replace(/\D/g, '');
    const email = document.getElementById('rpEmail').value.trim().toLowerCase();
    const verifyField = document.getElementById('rpVerify').value.trim();
    const newPassword = document.getElementById('rpNewPassword').value;
    const confirmPassword = document.getElementById('rpConfirmPassword').value;

    if (citizenId.length !== 13 || !email || !verifyField) {
      errEl.textContent = 'กรุณากรอกเลขบัตรประชาชน 13 หลัก อีเมล และเบอร์โทร/รหัสบุคลากรให้ครบถ้วน';
      errEl.classList.remove('hidden');
      return;
    }
    if (newPassword.length < 6) {
      errEl.textContent = 'รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร';
      errEl.classList.remove('hidden');
      return;
    }
    if (newPassword !== confirmPassword) {
      errEl.textContent = 'รหัสผ่านใหม่และการยืนยันรหัสผ่านไม่ตรงกัน';
      errEl.classList.remove('hidden');
      return;
    }

    if (useSupabase && sbClient) {
      try {
        const { data, error } = await sbClient.rpc('pju_reset_password', {
          p_citizen_id: citizenId,
          p_email: email,
          p_verify_field: verifyField,
          p_new_password: newPassword
        });
        if (error) throw error;
        if (data?.error) {
          errEl.textContent = data.error;
          errEl.classList.remove('hidden');
          return;
        }
        okEl.textContent = data?.message || 'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว';
        okEl.classList.remove('hidden');
        e.target.reset();
        setTimeout(() => {
          switchAuthTab('login');
          const idInp = document.getElementById('loginIdentifier');
          if (idInp) idInp.value = citizenId;
        }, 1600);
        return;
      } catch {
        errEl.textContent = 'ไม่สามารถเชื่อมต่อระบบเปลี่ยนรหัสผ่านได้ กรุณาลองใหม่อีกครั้ง';
        errEl.classList.remove('hidden');
        return;
      }
    }

    if (apiAvailable) {
      try {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ citizenId, email, verifyField, newPassword })
        });
        const json = await res.json();
        if (!res.ok) {
          errEl.textContent = json.error || 'เปลี่ยนรหัสผ่านไม่สำเร็จ';
          errEl.classList.remove('hidden');
          return;
        }
        okEl.textContent = json.message || 'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว';
        okEl.classList.remove('hidden');
        e.target.reset();
        setTimeout(() => {
          switchAuthTab('login');
          const idInp = document.getElementById('loginIdentifier');
          if (idInp) idInp.value = citizenId;
        }, 1600);
        return;
      } catch {}
    }

    // Local fallback
    const users = getLocalUsers();
    const digits = verifyField.replace(/\D/g, '');
    const idx = users.findIndex(
      (u) => u.citizenId === citizenId && u.email.toLowerCase() === email && u.phone.replace(/\D/g, '') === digits
    );
    if (idx < 0) {
      errEl.textContent = 'ข้อมูลยืนยันตัวตนไม่ตรงกับในระบบ กรุณาตรวจสอบอีกครั้ง';
      errEl.classList.remove('hidden');
      return;
    }
    users[idx].password = newPassword;
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
    okEl.textContent = 'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว กรุณาเข้าสู่ระบบด้วยรหัสผ่านใหม่';
    okEl.classList.remove('hidden');
    e.target.reset();
    setTimeout(() => switchAuthTab('login'), 1500);
  });

  document.getElementById('headerLogoutBtn')?.addEventListener('click', logoutAll);
  document.getElementById('bannerLogoutBtn')?.addEventListener('click', logoutAll);
  document.getElementById('teacherBannerLogout')?.addEventListener('click', logoutAll);

  document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('loginErrorMsg');
    errEl.classList.add('hidden');
    const identifier = document.getElementById('loginIdentifier').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!identifier || !password) {
      errEl.textContent = 'กรุณากรอกชื่อผู้ใช้/เลขบัตรประชาชน และรหัสผ่าน';
      errEl.classList.remove('hidden');
      return;
    }

    if (useSupabase && sbClient) {
      try {
        const { data, error } = await sbClient.rpc('pju_login', {
          p_identifier: identifier,
          p_password: password
        });
        if (error) throw error;
        if (data?.error) {
          errEl.textContent = data.error;
          errEl.classList.remove('hidden');
          return;
        }
        if (data?.role === 'teacher' && data.teacher) {
          setLoggedInTeacher(data.teacher);
        } else if (data?.user) {
          setLoggedInUser(data.user);
        }
        document.getElementById('authModal').classList.add('hidden');
        e.target.reset();
        return;
      } catch {
        errEl.textContent = 'ไม่สามารถเชื่อมต่อระบบได้ กรุณาลองใหม่อีกครั้ง';
        errEl.classList.remove('hidden');
        return;
      }
    }

    if (apiAvailable) {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier, password })
        });
        const json = await res.json();
        if (!res.ok) {
          errEl.textContent = json.error || 'เข้าสู่ระบบไม่สำเร็จ';
          errEl.classList.remove('hidden');
          return;
        }
        if (json.role === 'teacher' && json.teacher) {
          setLoggedInTeacher(json.teacher);
        } else if (json.user) {
          setLoggedInUser(json.user);
        }
        document.getElementById('authModal').classList.add('hidden');
        e.target.reset();
        return;
      } catch {}
    }

    // Local fallback (GitHub Pages static mode): check Teacher accounts first, then Student accounts
    const norm = identifier.toLowerCase();
    const matchedTeacher = LOCAL_TEACHERS.find(
      (t) => (t.email.toLowerCase() === norm || t.staffCode.toLowerCase() === norm || t.citizenId === norm) && t.password === password
    );
    if (matchedTeacher) {
      const { password: _tpw, ...safeTeacher } = matchedTeacher;
      setLoggedInTeacher(safeTeacher);
      document.getElementById('authModal').classList.add('hidden');
      e.target.reset();
      return;
    }

    const users = getLocalUsers();
    const matched = users.find((u) => (u.email.toLowerCase() === norm || u.citizenId === identifier) && u.password === password);
    if (!matched) {
      errEl.textContent = 'ไม่พบบัญชีหรือรหัสผ่านไม่ถูกต้อง';
      errEl.classList.remove('hidden');
      return;
    }
    const { password: _pw, ...safeUser } = matched;
    setLoggedInUser(safeUser);
    document.getElementById('authModal').classList.add('hidden');
    e.target.reset();
  });

  document.getElementById('signupForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('signupErrorMsg');
    errEl.classList.add('hidden');

    const payload = {
      prefix: document.getElementById('suPrefix').value,
      fullName: document.getElementById('suFullName').value.trim(),
      citizenId: document.getElementById('suCitizenId').value.replace(/\D/g, ''),
      phone: document.getElementById('suPhone').value.trim(),
      email: document.getElementById('suEmail').value.trim().toLowerCase(),
      school: document.getElementById('suSchool').value.trim(),
      password: document.getElementById('suPassword').value
    };

    if (!payload.fullName || !payload.phone || !payload.email || !payload.school) {
      errEl.textContent = 'กรุณากรอกข้อมูลการลงทะเบียนให้ครบถ้วน';
      errEl.classList.remove('hidden');
      return;
    }
    if (payload.citizenId.length !== 13) {
      errEl.textContent = 'เลขประจำตัวประชาชนต้องมี 13 หลัก';
      errEl.classList.remove('hidden');
      return;
    }
    if (payload.password.length < 6) {
      errEl.textContent = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
      errEl.classList.remove('hidden');
      return;
    }

    if (useSupabase && sbClient) {
      try {
        const { data, error } = await sbClient.rpc('pju_signup', {
          p_prefix: payload.prefix,
          p_full_name: payload.fullName,
          p_citizen_id: payload.citizenId,
          p_email: payload.email,
          p_phone: payload.phone,
          p_school: payload.school,
          p_password: payload.password
        });
        if (error) throw error;
        if (data?.error) {
          errEl.textContent = data.error;
          errEl.classList.remove('hidden');
          return;
        }
        setLoggedInUser(data.user);
        document.getElementById('authModal').classList.add('hidden');
        e.target.reset();
        return;
      } catch {
        errEl.textContent = 'ไม่สามารถบันทึกข้อมูลลงทะเบียนได้ กรุณาลองใหม่อีกครั้ง';
        errEl.classList.remove('hidden');
        return;
      }
    }

    if (apiAvailable) {
      try {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const json = await res.json();
        if (!res.ok) {
          errEl.textContent = json.error || 'ลงทะเบียนไม่สำเร็จ';
          errEl.classList.remove('hidden');
          return;
        }
        setLoggedInUser(json.user);
        document.getElementById('authModal').classList.add('hidden');
        e.target.reset();
        return;
      } catch {}
    }

    const users = getLocalUsers();
    if (users.some((u) => u.citizenId === payload.citizenId || u.email.toLowerCase() === payload.email)) {
      errEl.textContent = 'เลขประจำตัวประชาชนหรืออีเมลนี้เคยลงทะเบียนแล้ว กรุณาเข้าสู่ระบบ';
      errEl.classList.remove('hidden');
      return;
    }
    users.push(payload);
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
    const { password: _pw, ...safeUser } = payload;
    setLoggedInUser(safeUser);
    document.getElementById('authModal').classList.add('hidden');
    e.target.reset();
  });
}

function getLocalUsers() {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function openAuthModal(mode = 'login') {
  switchAuthTab(mode);
  document.getElementById('authModal')?.classList.remove('hidden');
}

function switchAuthTab(mode) {
  const isLogin = mode === 'login';
  const isSignup = mode === 'signup';
  const isReset = mode === 'reset';
  document.getElementById('authTabLogin')?.classList.toggle('active', isLogin);
  document.getElementById('authTabSignup')?.classList.toggle('active', isSignup);
  document.getElementById('loginForm')?.classList.toggle('hidden', !isLogin);
  document.getElementById('signupForm')?.classList.toggle('hidden', !isSignup);
  document.getElementById('resetPasswordForm')?.classList.toggle('hidden', !isReset);
  document.getElementById('loginErrorMsg')?.classList.add('hidden');
  document.getElementById('signupErrorMsg')?.classList.add('hidden');
  document.getElementById('resetErrorMsg')?.classList.add('hidden');
  document.getElementById('resetSuccessMsg')?.classList.add('hidden');
}

function setLoggedInUser(user) {
  currentTeacher = null;
  localStorage.removeItem(TEACHER_SESSION_KEY);
  currentUser = user;
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
  syncAuthUI();
}

function setLoggedInTeacher(teacher) {
  currentUser = null;
  localStorage.removeItem(AUTH_SESSION_KEY);
  currentTeacher = teacher;
  localStorage.setItem(TEACHER_SESSION_KEY, JSON.stringify(teacher));
  syncAuthUI();
  renderTeacherDashboard();
}

function logoutAll() {
  currentUser = null;
  currentTeacher = null;
  localStorage.removeItem(AUTH_SESSION_KEY);
  localStorage.removeItem(TEACHER_SESSION_KEY);
  syncAuthUI();
}

function syncAuthUI() {
  const headerAuthBtn = document.getElementById('headerAuthBtn');
  const headerUserPill = document.getElementById('headerUserPill');
  const headerUserName = document.getElementById('headerUserName');
  const authGate = document.getElementById('admissionAuthGate');
  const signedInBanner = document.getElementById('signedInBanner');
  const admissionForm = document.getElementById('admissionForm');
  const studentPortalCard = document.getElementById('studentPortalCard');
  const teacherDashboardSection = document.getElementById('teacherDashboardSection');

  if (currentTeacher) {
    headerAuthBtn?.classList.add('hidden');
    headerUserPill?.classList.remove('hidden');
    if (headerUserName) headerUserName.textContent = currentTeacher.name;

    studentPortalCard?.classList.add('hidden');
    teacherDashboardSection?.classList.remove('hidden');
    const tName = document.getElementById('teacherBannerName');
    const tMeta = document.getElementById('teacherBannerMeta');
    if (tName) tName.textContent = `${currentTeacher.name} (${currentTeacher.staffCode})`;
    if (tMeta) tMeta.textContent = ` · ${currentTeacher.role} — ${currentTeacher.faculty}`;
    renderTeacherDashboard();
    return;
  }

  teacherDashboardSection?.classList.add('hidden');
  studentPortalCard?.classList.remove('hidden');

  if (currentUser) {
    headerAuthBtn?.classList.add('hidden');
    headerUserPill?.classList.remove('hidden');
    if (headerUserName) headerUserName.textContent = `${currentUser.prefix}${currentUser.fullName}`;
    authGate?.classList.add('hidden');
    signedInBanner?.classList.remove('hidden');
    admissionForm?.classList.remove('hidden');

    const bName = document.getElementById('bannerUserName');
    const bMeta = document.getElementById('bannerUserMeta');
    if (bName) bName.textContent = `${currentUser.prefix}${currentUser.fullName}`;
    if (bMeta) bMeta.textContent = ` (${currentUser.citizenId} · ${currentUser.school})`;
  } else {
    headerAuthBtn?.classList.remove('hidden');
    headerUserPill?.classList.add('hidden');
    authGate?.classList.remove('hidden');
    signedInBanner?.classList.add('hidden');
    admissionForm?.classList.add('hidden');
  }
  renderSavedApplications();
}

function initTeacherControls() {
  const facFilter = document.getElementById('teacherFacultyFilter');
  if (facFilter) {
    FACULTIES.forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f.name;
      opt.textContent = f.name;
      facFilter.appendChild(opt);
    });
    facFilter.addEventListener('change', renderTeacherDashboard);
  }
  document.getElementById('teacherStageFilter')?.addEventListener('change', renderTeacherDashboard);
  document.getElementById('teacherSearchInput')?.addEventListener('input', renderTeacherDashboard);
}

// =========================================================================
// Admission Page: Form, File Upload (with DataURL for Teacher Preview) & Track
// =========================================================================
function initPortalTabs() {
  document.querySelectorAll('[data-portal-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchPortalTab(btn.getAttribute('data-portal-tab')));
  });

  document.getElementById('trackSearchBtn')?.addEventListener('click', () => {
    searchApplicationStatus(document.getElementById('trackInput').value.trim());
  });
  document.getElementById('trackInput')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchApplicationStatus(e.target.value.trim());
    }
  });
  document.querySelectorAll('[data-fill-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-fill-track');
      document.getElementById('trackInput').value = code;
      searchApplicationStatus(code);
    });
  });
}

function switchPortalTab(tabName) {
  const tabs = {
    apply: { btn: document.getElementById('tabApplyBtn'), panel: document.getElementById('panelApply') },
    track: { btn: document.getElementById('tabTrackBtn'), panel: document.getElementById('panelTrack') },
    results: { btn: document.getElementById('tabResultsBtn'), panel: document.getElementById('panelResults') }
  };
  Object.entries(tabs).forEach(([key, pair]) => {
    const active = key === tabName;
    pair.btn?.classList.toggle('active', active);
    pair.btn?.setAttribute('aria-selected', String(active));
    pair.panel?.classList.toggle('active', active);
  });
  if (tabName === 'results') renderResultsBoard();
}

function initAdmissionForm() {
  const facSelect = document.getElementById('appFaculty');
  const majorSelect = document.getElementById('appMajor');
  if (!facSelect) return;

  FACULTIES.forEach((f) => {
    const opt = document.createElement('option');
    opt.value = f.name;
    opt.textContent = f.name;
    facSelect.appendChild(opt);
  });

  facSelect.addEventListener('change', () => {
    const chosen = FACULTIES.find((f) => f.name === facSelect.value);
    majorSelect.innerHTML = '';
    if (!chosen) {
      majorSelect.disabled = true;
      majorSelect.innerHTML = '<option value="">-- กรุณาเลือกคณะก่อน --</option>';
      return;
    }
    majorSelect.disabled = false;
    chosen.majors.forEach((m, idx) => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = m;
      if (idx === 0) opt.selected = true;
      majorSelect.appendChild(opt);
    });
  });

  const dropzone = document.getElementById('portfolioDropzone');
  const fileInput = document.getElementById('portfolioFile');
  document.getElementById('selectFileBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.click();
  });
  dropzone?.addEventListener('click', () => { if (!selectedPortfolioFile) fileInput.click(); });
  fileInput?.addEventListener('change', () => { if (fileInput.files?.[0]) handleSelectedFile(fileInput.files[0]); });
  dropzone?.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files?.[0]) handleSelectedFile(e.dataTransfer.files[0]);
  });
  document.getElementById('removeFileBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    clearSelectedFile();
  });

  document.getElementById('admissionForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleAdmissionSubmit(e.target);
  });
}

function handleSelectedFile(file) {
  const errEl = document.getElementById('formErrorMsg');
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdf) {
    errEl.textContent = 'รองรับเฉพาะไฟล์นามสกุล .PDF เท่านั้น กรุณาเลือกไฟล์ PDF ใหม่อีกครั้ง';
    errEl.classList.remove('hidden');
    clearSelectedFile();
    return;
  }
  if (file.size > 20 * 1024 * 1024) {
    errEl.textContent = 'ขนาดไฟล์พอร์ตโฟลิโอเกิน 20 MB กรุณาย่อขนาดไฟล์แล้วลองใหม่อีกครั้ง';
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');
  selectedPortfolioFile = file;
  selectedPortfolioDataUrl = '';

  // Read PDF as DataURL (up to 4MB) so teachers can download/preview it directly
  if (file.size <= 4 * 1024 * 1024) {
    const reader = new FileReader();
    reader.onload = () => { selectedPortfolioDataUrl = String(reader.result || ''); };
    reader.readAsDataURL(file);
  }

  const baseName = file.name.replace(/\.pdf$/i, '');
  const customInput = document.getElementById('portfolioCustomName');
  if (customInput) customInput.value = baseName;

  document.getElementById('fileSizeDisplay').textContent = formatFileSize(file.size);
  document.getElementById('portfolioDropzone')?.classList.add('uploaded');
  document.getElementById('uploadPlaceholder').classList.add('hidden');
  document.getElementById('uploadPreview').classList.remove('hidden');
}

function clearSelectedFile() {
  selectedPortfolioFile = null;
  selectedPortfolioDataUrl = '';
  const inp = document.getElementById('portfolioFile');
  if (inp) inp.value = '';
  const customInput = document.getElementById('portfolioCustomName');
  if (customInput) customInput.value = '';
  document.getElementById('portfolioDropzone')?.classList.remove('uploaded');
  document.getElementById('uploadPlaceholder')?.classList.remove('hidden');
  document.getElementById('uploadPreview')?.classList.add('hidden');
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function handleAdmissionSubmit(form) {
  const errEl = document.getElementById('formErrorMsg');
  errEl.classList.add('hidden');

  const round = document.getElementById('appRound').value;
  const faculty = document.getElementById('appFaculty').value;
  const major = document.getElementById('appMajor').value;
  const prefix = document.getElementById('appPrefix').value;
  const fullName = document.getElementById('appFullName').value.trim();
  const citizenId = document.getElementById('appCitizenId').value.replace(/\D/g, '');
  const email = document.getElementById('appEmail').value.trim();
  const phone = document.getElementById('appPhone').value.trim();
  const gpax = document.getElementById('appGpax').value.trim();
  const school = document.getElementById('appSchool').value.trim();
  const scholarship = document.getElementById('appScholarship').value;
  const portfolioUrl = document.getElementById('appPortfolioUrl').value.trim();
  const statement = document.getElementById('appStatement').value.trim();
  const consent = document.getElementById('appConsent').checked;

  if (!faculty) return showFormError('กรุณาเลือกคณะ / วิทยาลัยที่ต้องการสมัคร');
  if (!major) return showFormError('กรุณาเลือกสาขาวิชาที่ต้องการสมัคร (ช่องขวาสุด)');
  if (!fullName || !email || !phone || !school) return showFormError('กรุณากรอกข้อมูลส่วนตัวและโรงเรียนเดิมให้ครบถ้วน');
  if (citizenId.length !== 13) return showFormError('กรุณากรอกเลขประจำตัวประชาชนให้ครบ 13 หลัก');
  const gpaxNum = parseFloat(gpax);
  if (isNaN(gpaxNum) || gpaxNum < 0 || gpaxNum > 4) return showFormError('กรุณากรอกเกรดเฉลี่ยสะสม (GPAX) ระหว่าง 0.00 – 4.00');
  if (round.includes('Portfolio') && !selectedPortfolioFile && !portfolioUrl) {
    return showFormError('สำหรับการสมัครรอบ Portfolio กรุณาอัปโหลดไฟล์พอร์ตโฟลิโอ หรือระบุลิงก์ผลงานอย่างน้อย 1 ช่องทาง');
  }
  if (!consent) return showFormError('กรุณาติ๊กยืนยันความถูกต้องของข้อมูลก่อนส่งใบสมัคร');

  let finalPortfolioName = 'แนบผ่านลิงก์ผลงานออนไลน์';
  if (selectedPortfolioFile) {
    const rawCustom = (document.getElementById('portfolioCustomName')?.value || '').trim().replace(/\.pdf$/i, '');
    finalPortfolioName = rawCustom ? `${rawCustom}.pdf` : selectedPortfolioFile.name;
  }

  const payload = {
    round, faculty, major, prefix, fullName, citizenId, email, phone,
    gpax: gpaxNum.toFixed(2), school, scholarship,
    portfolioFileName: finalPortfolioName,
    portfolioFileSize: selectedPortfolioFile ? formatFileSize(selectedPortfolioFile.size) : '-',
    portfolioDataUrl: selectedPortfolioDataUrl,
    portfolioUrl, statement,
    submittedAt: new Date().toLocaleString('th-TH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  };

  let appRecord;
  if (useSupabase && sbClient) {
    try {
      const randomCode = Math.floor(10000 + Math.random() * 89999);
      const appId = `PJU70-${randomCode}`;
      const { data, error } = await sbClient
        .from('pju_applications')
        .insert([{
          app_id: appId,
          round: payload.round,
          faculty: payload.faculty,
          major: payload.major,
          prefix: payload.prefix,
          full_name: payload.fullName,
          citizen_id: payload.citizenId,
          email: payload.email,
          phone: payload.phone,
          gpax: payload.gpax,
          school: payload.school,
          scholarship: payload.scholarship,
          portfolio_file_name: payload.portfolioFileName,
          portfolio_file_size: payload.portfolioFileSize,
          portfolio_data_url: payload.portfolioDataUrl.length <= 2_500_000 ? payload.portfolioDataUrl : '',
          portfolio_url: payload.portfolioUrl,
          statement: payload.statement,
          submitted_at: payload.submittedAt,
          stage: 1
        }])
        .select()
        .single();
      if (error) throw error;
      appRecord = mapSupabaseRow(data);
      upsertCachedApplication(appRecord);
    } catch (err) {
      return showFormError('ไม่สามารถบันทึกใบสมัครได้ กรุณาลองใหม่อีกครั้ง');
    }
  } else if (apiAvailable) {
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!res.ok) return showFormError(json.error || 'เกิดข้อผิดพลาดในการบันทึกใบสมัคร');
      appRecord = json.application;
      upsertCachedApplication(appRecord);
    } catch {
      return showFormError('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ฐานข้อมูลได้ กรุณาลองใหม่อีกครั้ง');
    }
  } else {
    const randomCode = Math.floor(10000 + Math.random() * 89999);
    // Avoid exceeding localStorage quota with very large base64 strings
    const safeDataUrl = payload.portfolioDataUrl.length <= 1_500_000 ? payload.portfolioDataUrl : '';
    appRecord = { ...payload, portfolioDataUrl: safeDataUrl, appId: `PJU70-${randomCode}`, stage: 1, reviewScore: null, reviewNote: '', reviewedBy: '' };
    saveApplicationLocal(appRecord);
    upsertCachedApplication(appRecord);
  }

  renderSavedApplications();
  openReceiptModal(appRecord);
  form.reset();
  clearSelectedFile();
  document.getElementById('appMajor').disabled = true;
  document.getElementById('appMajor').innerHTML = '<option value="">-- กรุณาเลือกคณะก่อน --</option>';
  syncAuthUI();
}

function showFormError(msg) {
  const errEl = document.getElementById('formErrorMsg');
  errEl.textContent = msg;
  errEl.classList.remove('hidden');
}

function openReceiptModal(record) {
  const modal = document.getElementById('receiptModal');
  const body = document.getElementById('receiptModalBody');
  body.innerHTML = `
    <div class="receipt-banner">
      <h3 id="receiptTitle" style="font-family:var(--font-heading); font-size:1.18rem; margin-bottom:4px;">
        ยืนยันการยื่นใบสมัครและพอร์ตโฟลิโอเรียบร้อยแล้ว
      </h3>
      <p style="font-size:0.88rem; color:#e4ddf0;">รหัสใบสมัครของคุณคือ <strong style="color:#ffffff; font-size:1.06rem;">${escapeHtml(record.appId)}</strong></p>
    </div>

    <div class="receipt-summary">
      <div><strong>ชื่อ-นามสกุล:</strong> ${escapeHtml(record.prefix + record.fullName)}</div>
      <div><strong>รอบที่สมัคร:</strong> ${escapeHtml(record.round)}</div>
      <div><strong>คณะ:</strong> ${escapeHtml(record.faculty)}</div>
      <div><strong>สาขาวิชา:</strong> ${escapeHtml(record.major)}</div>
      <div><strong>GPAX / โรงเรียน:</strong> ${escapeHtml(record.gpax)} (${escapeHtml(record.school)})</div>
      <div><strong>เอกสารพอร์ตโฟลิโอ:</strong> ${escapeHtml(record.portfolioFileName)}</div>
    </div>

    <div class="payin-box">
      <div class="payin-qr" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="58" height="58" fill="#2b0c4e">
          <rect x="4" y="4" width="18" height="18" rx="2"/><rect x="8" y="8" width="10" height="10" fill="#fff"/><rect x="11" y="11" width="4" height="4"/>
          <rect x="42" y="4" width="18" height="18" rx="2"/><rect x="46" y="8" width="10" height="10" fill="#fff"/><rect x="49" y="11" width="4" height="4"/>
          <rect x="4" y="42" width="18" height="18" rx="2"/><rect x="8" y="46" width="10" height="10" fill="#fff"/><rect x="11" y="49" width="4" height="4"/>
          <rect x="28" y="8" width="6" height="6"/><rect x="28" y="20" width="6" height="6"/><rect x="28" y="32" width="8" height="8"/>
          <rect x="42" y="28" width="6" height="6"/><rect x="52" y="28" width="8" height="8"/><rect x="42" y="42" width="8" height="8"/><rect x="54" y="52" width="6" height="6"/>
        </svg>
      </div>
      <div style="font-size:0.84rem; color:var(--ink-700);">
        <strong style="color:var(--green-900); display:block;">ใบชำระค่าธรรมเนียมการสมัคร (Pay-in QR · 300 บาท)</strong>
        <span>กรุณาสแกนผ่าน Mobile Banking ภายใน 3 วันทำการเพื่อยืนยันใบสมัครให้สมบูรณ์</span>
      </div>
    </div>

    <div class="receipt-actions">
      <button type="button" class="btn btn-outline btn-sm" id="copyAppIdBtn">คัดลอกรหัสใบสมัคร</button>
      <button type="button" class="btn btn-primary btn-sm" id="goTrackAppBtn">ตรวจสอบสถานะทันที</button>
    </div>
  `;
  modal.classList.remove('hidden');
  document.getElementById('copyAppIdBtn').addEventListener('click', (e) => {
    navigator.clipboard?.writeText(record.appId);
    e.target.textContent = 'คัดลอกแล้ว ✓';
  });
  document.getElementById('goTrackAppBtn').addEventListener('click', () => {
    modal.classList.add('hidden');
    switchPortalTab('track');
    document.getElementById('trackInput').value = record.appId;
    searchApplicationStatus(record.appId);
  });
}

function searchApplicationStatus(query) {
  const container = document.getElementById('trackResultContainer');
  if (!container) return;
  if (!query) {
    container.innerHTML = '<div class="form-error-msg" style="margin-bottom:20px;">กรุณากรอกรหัสใบสมัคร หรือเลขประจำตัวประชาชน 13 หลัก</div>';
    return;
  }

  const normalized = query.toUpperCase().replace(/\s+/g, '');
  const found = cachedApplications.find((a) => a.appId.toUpperCase() === normalized || a.citizenId === normalized);
  if (!found) {
    container.innerHTML = `<div class="form-error-msg" style="margin-bottom:20px;">ไม่พบข้อมูลใบสมัครสำหรับ "${escapeHtml(query)}"</div>`;
    return;
  }

  const stages = [
    { step: 1, title: '1. ส่งใบสมัครแล้ว', desc: 'ระบบได้รับข้อมูลและพอร์ตโฟลิโอเรียบร้อย' },
    { step: 2, title: '2. ตรวจเอกสาร/พอร์ต', desc: 'อาจารย์ประจำสาขากำลังพิจารณาผลงาน' },
    { step: 3, title: '3. ประกาศสิทธิ์สัมภาษณ์', desc: 'ผ่านเกณฑ์พอร์ตโฟลิโอ มีสิทธิ์สอบสัมภาษณ์' },
    { step: 4, title: '4. ยืนยันสิทธิ์เข้าศึกษา', desc: 'ขึ้นทะเบียนเป็นนักศึกษาใหม่ ม.พ่อโจ' }
  ];

  const reviewHtml = (found.reviewScore !== null && found.reviewScore !== undefined) || found.reviewNote
    ? `<div style="margin-top:14px; padding:12px 14px; background:#ffffff; border:1px solid var(--border-light); border-radius:10px; font-size:0.86rem;">
        <strong style="color:var(--green-800);">ผลการประเมินจากอาจารย์ผู้ตรวจพอร์ต:</strong>
        ${found.reviewScore !== null && found.reviewScore !== undefined ? `<span class="round-status status-open" style="margin-left:8px;">คะแนน ${escapeHtml(found.reviewScore)} / 100</span>` : ''}
        ${found.reviewNote ? `<p style="margin-top:6px; color:var(--ink-700);">ความเห็น: ${escapeHtml(found.reviewNote)}</p>` : ''}
        ${found.reviewedBy ? `<small style="color:var(--ink-500);">ผู้ประเมิน: ${escapeHtml(found.reviewedBy)}</small>` : ''}
      </div>`
    : '';

  const interviewSlipHtml = Number(found.stage) === 3
    ? `<div class="interview-slip-box">
        <strong style="color:var(--green-800); display:block; margin-bottom:4px;">ประกาศสิทธิ์สอบสัมภาษณ์ (ผ่านการคัดเลือกแฟ้มสะสมผลงาน)</strong>
        <div><strong>วัน–เวลาสอบสัมภาษณ์:</strong> ${escapeHtml(found.interviewDate || 'รอคณะกำหนดวันเวลา (ติดตามที่แท็บประกาศผลสัมภาษณ์)')}</div>
        <div><strong>สถานที่ / ห้องสอบสัมภาษณ์:</strong> ${escapeHtml(found.interviewLocation || 'ประกาศผ่านหน้าเว็บไซต์คณะ')}</div>
      </div>`
    : Number(found.stage) === 4
    ? `<div class="interview-slip-box">
        <strong style="color:var(--green-800); display:block; margin-bottom:4px;">ประกาศผลการสอบสัมภาษณ์: ผ่านการคัดเลือกเข้าศึกษา (มีสิทธิ์ยืนยันสิทธิ์)</strong>
        <div>ขอแสดงความยินดี ท่านผ่านการสอบสัมภาษณ์เข้าศึกษาต่อใน <strong>${escapeHtml(found.faculty)}</strong> สาขา${escapeHtml(found.major)}</div>
      </div>`
    : '';

  container.innerHTML = `
    <div class="status-card">
      <div class="status-card-header">
        <div>
          <span class="app-code-badge">${escapeHtml(found.appId)}</span>
          <h3 style="font-family:var(--font-heading); margin-top:8px; color:var(--green-900);">${escapeHtml(found.prefix + found.fullName)}</h3>
          <div style="font-size:0.88rem; color:var(--ink-700);">${escapeHtml(found.faculty)} · สาขา${escapeHtml(found.major)}</div>
        </div>
        <div style="text-align:right; font-size:0.84rem; color:var(--ink-500);">
          <div><strong>${escapeHtml(found.round)}</strong></div>
          <div>ยื่นสมัครเมื่อ: ${escapeHtml(found.submittedAt)}</div>
          <div>ไฟล์พอร์ต: ${escapeHtml(found.portfolioFileName)}</div>
        </div>
      </div>

      <div class="status-stepper">
        ${stages.map((s) => {
          const cls = s.step < found.stage ? 'done' : s.step === found.stage ? 'current' : '';
          const icon = s.step < found.stage ? '✓ ' : s.step === found.stage ? '● ' : '○ ';
          return `<div class="stepper-item ${cls}"><strong>${icon}${s.title}</strong><span style="color:var(--ink-500);">${s.desc}</span></div>`;
        }).join('')}
      </div>
      ${interviewSlipHtml}
      ${reviewHtml}
      <div style="margin-top:16px;">
        <a href="reveal.html?app=${encodeURIComponent(found.appId)}" class="btn btn-primary btn-sm">ดูหนังสือประกาศผลการคัดเลือกอย่างเป็นทางการ</a>
      </div>
    </div>
  `;
}

// =========================================================================
// Official Interview & Admission Results Announcement Board
// =========================================================================
function initResultsBoardControls() {
  const facFilter = document.getElementById('resultsFacultyFilter');
  if (facFilter) {
    FACULTIES.forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f.name;
      opt.textContent = f.name;
      facFilter.appendChild(opt);
    });
    facFilter.addEventListener('change', renderResultsBoard);
  }
  document.getElementById('resultsSearchInput')?.addEventListener('input', renderResultsBoard);
}

function renderResultsBoard() {
  const passedBody = document.getElementById('resultsPassedBody');
  const interviewBody = document.getElementById('resultsInterviewBody');
  if (!passedBody || !interviewBody) return;

  const q = (document.getElementById('resultsSearchInput')?.value || '').trim().toLowerCase();
  const fac = document.getElementById('resultsFacultyFilter')?.value || 'all';

  const matchFilter = (a) => {
    const okFac = fac === 'all' || a.faculty === fac;
    const okQ = !q || a.appId.toLowerCase().includes(q) || a.fullName.toLowerCase().includes(q) || a.major.toLowerCase().includes(q);
    return okFac && okQ;
  };

  const passedList = cachedApplications.filter((a) => Number(a.stage) === 4 && matchFilter(a));
  const interviewList = cachedApplications.filter((a) => Number(a.stage) === 3 && matchFilter(a));

  const pCount = document.getElementById('resPassedCount');
  const iCount = document.getElementById('resInterviewCount');
  if (pCount) pCount.textContent = cachedApplications.filter((a) => Number(a.stage) === 4).length;
  if (iCount) iCount.textContent = cachedApplications.filter((a) => Number(a.stage) === 3).length;

  passedBody.innerHTML = passedList.length === 0
    ? '<tr><td colspan="5" style="text-align:center; padding:22px; color:var(--ink-500);">ยังไม่มีประกาศรายชื่อผู้ผ่านการสอบสัมภาษณ์ในขณะนี้</td></tr>'
    : passedList.map((a, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong style="font-family:'Inter',sans-serif; color:var(--green-800);">${escapeHtml(a.appId)}</strong></td>
        <td><strong>${escapeHtml(a.prefix + a.fullName)}</strong><br/><small style="color:var(--ink-500);">${escapeHtml(a.school)}</small></td>
        <td>${escapeHtml(a.faculty)}<br/><small style="color:var(--ink-500);">${escapeHtml(a.major)}</small></td>
        <td><span class="round-status status-open">ผ่านการสอบสัมภาษณ์ / มีสิทธิ์เข้าศึกษา</span></td>
      </tr>
    `).join('');

  interviewBody.innerHTML = interviewList.length === 0
    ? '<tr><td colspan="6" style="text-align:center; padding:22px; color:var(--ink-500);">ยังไม่มีประกาศรายชื่อผู้มีสิทธิ์สอบสัมภาษณ์ในขณะนี้</td></tr>'
    : interviewList.map((a, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong style="font-family:'Inter',sans-serif; color:var(--green-800);">${escapeHtml(a.appId)}</strong></td>
        <td><strong>${escapeHtml(a.prefix + a.fullName)}</strong><br/><small style="color:var(--ink-500);">${escapeHtml(a.school)}</small></td>
        <td>${escapeHtml(a.faculty)}<br/><small style="color:var(--ink-500);">${escapeHtml(a.major)}</small></td>
        <td><strong>${escapeHtml(a.interviewDate || 'รอประกาศวัน-เวลา')}</strong></td>
        <td>${escapeHtml(a.interviewLocation || 'ห้องสอบสัมภาษณ์ประจำคณะ')}</td>
      </tr>
    `).join('');
}

// =========================================================================
// Teacher Role Dashboard (Rendered automatically on admission.html for Teacher accounts)
// =========================================================================
function renderTeacherDashboard() {
  const tbody = document.getElementById('teacherTableBody');
  if (!tbody || !currentTeacher) return;

  const all = cachedApplications;
  document.getElementById('kpiTotal').textContent = all.length;
  document.getElementById('kpiPending').textContent = all.filter((a) => Number(a.stage) <= 2).length;
  document.getElementById('kpiInterview').textContent = all.filter((a) => Number(a.stage) === 3).length;
  document.getElementById('kpiConfirmed').textContent = all.filter((a) => Number(a.stage) === 4).length;

  const q = (document.getElementById('teacherSearchInput')?.value || '').trim().toLowerCase();
  const fac = document.getElementById('teacherFacultyFilter')?.value || 'all';
  const stage = document.getElementById('teacherStageFilter')?.value || 'all';

  const filtered = all.filter((a) => {
    const matchFac = fac === 'all' || a.faculty === fac;
    const matchStage = stage === 'all' || String(a.stage) === stage;
    const matchQ = !q ||
      a.appId.toLowerCase().includes(q) ||
      a.fullName.toLowerCase().includes(q) ||
      a.school.toLowerCase().includes(q) ||
      a.major.toLowerCase().includes(q);
    return matchFac && matchStage && matchQ;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:28px; color:var(--ink-500);">ไม่พบรายการใบสมัครที่ตรงกับเงื่อนไข</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map((a) => {
    const scoreBadge = a.reviewScore !== null && a.reviewScore !== undefined
      ? `<span class="round-status status-open" style="margin-top:4px; display:inline-block;">คะแนน ${escapeHtml(a.reviewScore)}/100</span>`
      : '<span class="round-status status-upcoming" style="margin-top:4px; display:inline-block;">ยังไม่ให้คะแนน</span>';
    return `
      <tr>
        <td>
          <strong style="color:var(--green-800); font-family:'Inter',sans-serif;">${escapeHtml(a.appId)}</strong><br/>
          <small style="color:var(--ink-300);">${escapeHtml(a.submittedAt)}</small>
        </td>
        <td>
          <strong>${escapeHtml(a.prefix + a.fullName)}</strong><br/>
          <small style="color:var(--ink-500);">${escapeHtml(a.school)}</small>
        </td>
        <td>
          ${escapeHtml(a.faculty)}<br/>
          <small style="color:var(--ink-500);">${escapeHtml(a.major)}</small>
        </td>
        <td>
          <strong>GPAX ${escapeHtml(a.gpax)}</strong><br/>
          ${scoreBadge}
        </td>
        <td>
          <span class="round-status ${Number(a.stage) >= 3 ? 'status-open' : 'status-soon'}">${escapeHtml(STAGE_LABELS[a.stage] || 'รอตรวจ')}</span>
        </td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-open-review="${escapeHtml(a.appId)}">
              ดูพอร์ต / ประเมิน
            </button>
            <button type="button" class="btn btn-danger-outline btn-sm" data-delete-app="${escapeHtml(a.appId)}">
              ลบ
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('[data-open-review]').forEach((btn) => {
    btn.addEventListener('click', () => openPortfolioReviewModal(btn.getAttribute('data-open-review')));
  });
  tbody.querySelectorAll('[data-delete-app]').forEach((btn) => {
    btn.addEventListener('click', () => deleteApplication(btn.getAttribute('data-delete-app')));
  });
}

async function openPortfolioReviewModal(appId) {
  let app = cachedApplications.find((a) => a.appId === appId);
  if (useSupabase && sbClient) {
    try {
      const { data, error } = await sbClient
        .from('pju_applications')
        .select('*')
        .eq('app_id', appId)
        .single();
      if (!error && data) {
        app = mapSupabaseRow(data);
        upsertCachedApplication(app);
      }
    } catch {}
  } else if (apiAvailable) {
    try {
      const res = await fetch(`/api/applications/${encodeURIComponent(appId)}`);
      if (res.ok) {
        const json = await res.json();
        app = json.application;
        upsertCachedApplication(app);
      }
    } catch {}
  }
  if (!app) return;

  const modal = document.getElementById('reviewModal');
  const body = document.getElementById('reviewModalBody');

  let previewContent = `<p style="font-size:0.86rem; color:var(--ink-500);">ชื่อไฟล์ที่อัปโหลด: <strong>${escapeHtml(app.portfolioFileName)}</strong> (${escapeHtml(app.portfolioFileSize)})</p>`;
  if (app.portfolioDataUrl) {
    if (app.portfolioDataUrl.startsWith('data:image/')) {
      previewContent += `<img src="${app.portfolioDataUrl}" alt="ภาพพอร์ตโฟลิโอ" class="portfolio-preview-img" />`;
    } else if (app.portfolioDataUrl.startsWith('data:application/pdf')) {
      previewContent += `<div style="margin-top:10px;"><a href="${app.portfolioDataUrl}" download="${escapeHtml(app.portfolioFileName)}" class="btn btn-outline btn-sm">ดาวน์โหลดไฟล์ PDF พอร์ตโฟลิโอ</a></div>`;
    }
  }
  if (app.portfolioUrl) {
    previewContent += `<div style="margin-top:10px;"><a href="${escapeHtml(app.portfolioUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">เปิดลิงก์พอร์ตโฟลิโอออนไลน์ ↗</a></div>`;
  }

  body.innerHTML = `
    <div style="margin-bottom:14px;">
      <span class="app-code-badge">${escapeHtml(app.appId)}</span>
      <h3 id="reviewModalTitle" style="font-family:var(--font-heading); font-size:1.25rem; color:var(--green-900); margin-top:8px;">
        ${escapeHtml(app.prefix + app.fullName)}
      </h3>
      <p style="font-size:0.88rem; color:var(--ink-500);">${escapeHtml(app.faculty)} · ${escapeHtml(app.major)}</p>
    </div>

    <div class="receipt-summary" style="margin-bottom:12px;">
      <div><strong>โรงเรียนเดิม:</strong> ${escapeHtml(app.school)} · <strong>GPAX:</strong> ${escapeHtml(app.gpax)}</div>
      <div><strong>ติดต่อผู้สมัคร:</strong> ${escapeHtml(app.phone)} · ${escapeHtml(app.email)}</div>
      <div><strong>ทุนการศึกษาที่ขอ:</strong> ${escapeHtml(app.scholarship)}</div>
      <div><strong>เหตุผลและผลงานเด่น:</strong> ${escapeHtml(app.statement || '-')}</div>
    </div>

    <div class="portfolio-preview-box">
      <strong style="color:var(--green-900); display:block; margin-bottom:6px;">แฟ้มสะสมผลงาน (Portfolio) ของผู้สมัคร</strong>
      ${previewContent}
    </div>

    <form id="teacherReviewForm" class="review-form-box">
      <h4 style="font-family:var(--font-heading); color:var(--green-900); margin-bottom:12px;">บันทึกผลการตรวจพอร์ตโดยอาจารย์</h4>
      <div class="form-grid-2" style="margin-bottom:12px;">
        <div class="form-group">
          <label for="revStage">อัปเดตสถานะการพิจารณา</label>
          <select id="revStage">
            <option value="1" ${Number(app.stage) === 1 ? 'selected' : ''}>1. ส่งใบสมัครแล้ว</option>
            <option value="2" ${Number(app.stage) === 2 ? 'selected' : ''}>2. กำลังตรวจพอร์ต</option>
            <option value="3" ${Number(app.stage) === 3 ? 'selected' : ''}>3. ประกาศสิทธิ์สัมภาษณ์</option>
            <option value="4" ${Number(app.stage) === 4 ? 'selected' : ''}>4. ยืนยันสิทธิ์เข้าศึกษา</option>
          </select>
        </div>
        <div class="form-group">
          <label for="revScore">คะแนนพอร์ตโฟลิโอ (0 – 100)</label>
          <input type="number" id="revScore" min="0" max="100" value="${app.reviewScore !== null && app.reviewScore !== undefined ? escapeHtml(app.reviewScore) : ''}" placeholder="เช่น 90" />
        </div>
      </div>
      <div class="form-grid-2" style="margin-bottom:12px;">
        <div class="form-group">
          <label for="revInterviewDate">วัน–เวลาสอบสัมภาษณ์ (กรณีเรียกสัมภาษณ์)</label>
          <input type="text" id="revInterviewDate" value="${escapeHtml(app.interviewDate || '')}" placeholder="เช่น 20 ก.พ. 2570 เวลา 09:30 น." />
        </div>
        <div class="form-group">
          <label for="revInterviewLocation">สถานที่ / ลิงก์ห้องสัมภาษณ์</label>
          <input type="text" id="revInterviewLocation" value="${escapeHtml(app.interviewLocation || '')}" placeholder="เช่น อาคารคณะ ชั้น 3 ห้อง 302 หรือ Zoom" />
        </div>
      </div>
      <div class="form-group" style="margin-bottom:14px;">
        <label for="revNote">ความเห็นคณะกรรมการ / ข้อเสนอแนะ</label>
        <textarea id="revNote" rows="2" placeholder="ระบุความเห็นจากการตรวจแฟ้มสะสมผลงาน...">${escapeHtml(app.reviewNote || '')}</textarea>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <small style="color:var(--ink-500);">ผู้ประเมิน: <strong>${escapeHtml(currentTeacher?.name || '-')}</strong></small>
        <button type="submit" class="btn btn-primary btn-sm">บันทึกผลประเมิน (Realtime)</button>
      </div>
    </form>
  `;

  modal.classList.remove('hidden');

  document.getElementById('teacherReviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const stage = Number(document.getElementById('revStage').value);
    const scoreRaw = document.getElementById('revScore').value.trim();
    const reviewScore = scoreRaw === '' ? null : Math.max(0, Math.min(100, Number(scoreRaw)));
    const reviewNote = document.getElementById('revNote').value.trim();
    const interviewDate = document.getElementById('revInterviewDate').value.trim();
    const interviewLocation = document.getElementById('revInterviewLocation').value.trim();
    const reviewedBy = currentTeacher?.name || 'อาจารย์ผู้ตรวจ';

    if (useSupabase && sbClient) {
      try {
        const { data, error } = await sbClient
          .from('pju_applications')
          .update({
            stage,
            review_score: reviewScore,
            review_note: reviewNote,
            reviewed_by: reviewedBy,
            interview_date: interviewDate,
            interview_location: interviewLocation
          })
          .eq('app_id', app.appId)
          .select()
          .single();
        if (!error && data) {
          upsertCachedApplication(mapSupabaseRow(data));
        }
      } catch {}
    } else if (apiAvailable) {
      try {
        const res = await fetch(`/api/applications/${encodeURIComponent(app.appId)}/review`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ stage, reviewScore, reviewNote, reviewedBy, interviewDate, interviewLocation })
        });
        if (res.ok) {
          const json = await res.json();
          upsertCachedApplication(json.application);
        }
      } catch {}
    } else {
      const updated = { ...app, stage, reviewScore, reviewNote, reviewedBy, interviewDate, interviewLocation };
      upsertCachedApplication(updated);
      saveAllLocalApplications(cachedApplications);
    }

    renderTeacherDashboard();
    renderResultsBoard();
    modal.classList.add('hidden');
  });
}

// =========================================================================
// Supabase Cloud Realtime (Primary) -> Local SQLite API -> LocalStorage
// =========================================================================
async function initRealtimeDatabase() {
  const badge = document.getElementById('dbStatusBadge');
  const client = initSupabaseClient();

  if (client) {
    try {
      const { data, error } = await client
        .from('pju_applications')
        .select('*')
        .order('id', { ascending: false });
      if (!error && Array.isArray(data)) {
        useSupabase = true;
        cachedApplications = data.map(mapSupabaseRow);
        if (badge) badge.innerHTML = '<span class="live-dot"></span> เชื่อมต่อฐานข้อมูล Supabase Cloud · อัปเดตเรียลไทม์';
        renderSavedApplications();
        renderTeacherDashboard();
        renderResultsBoard();
        connectSupabaseRealtime();
        return;
      }
    } catch {}
  }

  try {
    const res = await fetch('/api/applications');
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    apiAvailable = true;
    cachedApplications = json.applications || [];
    if (badge) badge.innerHTML = '<span class="live-dot"></span> ระบบรับสมัครออนไลน์ · อัปเดตข้อมูลแบบเรียลไทม์';
    renderSavedApplications();
    renderTeacherDashboard();
    renderResultsBoard();
    connectSSE();
  } catch {
    apiAvailable = false;
    cachedApplications = getSavedApplicationsLocal();
    if (badge) badge.innerHTML = '<span class="live-dot"></span> ระบบรับสมัครออนไลน์พร้อมใช้งาน';
    renderSavedApplications();
    renderTeacherDashboard();
    renderResultsBoard();
  }
}

function connectSupabaseRealtime() {
  if (!sbClient) return;
  sbClient
    .channel('pju-applications-live')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'pju_applications' }, (payload) => {
      if (payload.eventType === 'DELETE' && payload.old?.app_id) {
        cachedApplications = cachedApplications.filter((a) => a.appId !== payload.old.app_id);
      } else if (payload.new && payload.new.app_id) {
        upsertCachedApplication(mapSupabaseRow(payload.new));
      }
      renderSavedApplications();
      renderTeacherDashboard();
      renderResultsBoard();
    })
    .subscribe();
}

function connectSSE() {
  if (typeof EventSource === 'undefined') return;
  const es = new EventSource('/api/events');
  const handleUpdate = (event) => {
    try {
      const record = JSON.parse(event.data);
      upsertCachedApplication(record);
      renderSavedApplications();
      renderTeacherDashboard();
      renderResultsBoard();
    } catch {}
  };
  es.addEventListener('application_created', handleUpdate);
  es.addEventListener('application_updated', handleUpdate);
  es.addEventListener('application_deleted', (event) => {
    try {
      const { appId } = JSON.parse(event.data);
      cachedApplications = cachedApplications.filter((a) => a.appId !== appId);
      renderSavedApplications();
      renderTeacherDashboard();
      renderResultsBoard();
    } catch {}
  });
}

async function deleteApplication(appId) {
  if (!confirm(`ต้องการลบใบสมัครรหัส ${appId} ออกจากระบบใช่หรือไม่?`)) return;

  if (useSupabase && sbClient) {
    try {
      const { error } = await sbClient.from('pju_applications').delete().eq('app_id', appId);
      if (error) throw error;
    } catch {
      alert('ไม่สามารถลบใบสมัครได้ กรุณาลองใหม่อีกครั้ง');
      return;
    }
  } else if (apiAvailable) {
    try {
      const res = await fetch(`/api/applications/${encodeURIComponent(appId)}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('delete failed');
    } catch {
      alert('ไม่สามารถลบใบสมัครได้ กรุณาลองใหม่อีกครั้ง');
      return;
    }
  }

  cachedApplications = cachedApplications.filter((a) => a.appId !== appId);
  saveAllLocalApplications(cachedApplications);

  const trackContainer = document.getElementById('trackResultContainer');
  if (trackContainer && trackContainer.textContent.includes(appId)) {
    trackContainer.innerHTML = '';
  }
  renderSavedApplications();
  renderTeacherDashboard();
  renderResultsBoard();
}

function upsertCachedApplication(record) {
  const idx = cachedApplications.findIndex((a) => a.appId === record.appId);
  if (idx >= 0) {
    // Keep existing dataUrl if SSE omitted it
    const existingDataUrl = cachedApplications[idx].portfolioDataUrl || '';
    cachedApplications[idx] = { ...cachedApplications[idx], ...record, portfolioDataUrl: record.portfolioDataUrl || existingDataUrl };
  } else {
    cachedApplications.unshift(record);
  }
}

function getSavedApplicationsLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAllLocalApplications(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {}
}

function saveApplicationLocal(record) {
  const apps = getSavedApplicationsLocal();
  apps.unshift(record);
  saveAllLocalApplications(apps);
}

function renderSavedApplications() {
  const sectionEl = document.getElementById('myAppsSection');
  const listEl = document.getElementById('savedAppsList');
  if (!listEl || !sectionEl) return;

  // Production privacy: only show logged-in student's own applications
  if (!currentUser) {
    sectionEl.classList.add('hidden');
    listEl.innerHTML = '';
    return;
  }

  const myApps = cachedApplications.filter((a) => a.citizenId === currentUser.citizenId);
  if (myApps.length === 0) {
    sectionEl.classList.add('hidden');
    listEl.innerHTML = '';
    return;
  }

  sectionEl.classList.remove('hidden');
  listEl.innerHTML = myApps.map((a) => `
    <div class="saved-app-item" data-view-app="${escapeHtml(a.appId)}">
      <div>
        <strong>${escapeHtml(a.appId)} · ${escapeHtml(a.prefix + a.fullName)}</strong>
        <span>${escapeHtml(a.faculty)} — ${escapeHtml(a.major)}</span>
      </div>
      <div style="display:flex; gap:6px; align-items:center; flex-shrink:0;">
        <span class="round-status status-open">ดูสถานะ</span>
        <button type="button" class="btn btn-danger-outline btn-sm" data-delete-my-app="${escapeHtml(a.appId)}" style="padding:3px 9px; font-size:0.74rem;">ลบ</button>
      </div>
    </div>
  `).join('');

  listEl.querySelectorAll('[data-view-app]').forEach((item) => {
    item.addEventListener('click', (e) => {
      if (e.target.closest('[data-delete-my-app]')) return;
      const id = item.getAttribute('data-view-app');
      document.getElementById('trackInput').value = id;
      searchApplicationStatus(id);
    });
  });

  listEl.querySelectorAll('[data-delete-my-app]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteApplication(btn.getAttribute('data-delete-my-app'));
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// =========================================================================
// Official Sealed Envelope Reveal Page (reveal.html)
// =========================================================================
let activeRevealApp = null;

async function initRevealPage() {
  await initRealtimeDatabase();

  const form = document.getElementById('revealSearchForm');
  const input = document.getElementById('revealQueryInput');
  const wrapper = document.getElementById('envelopeWrapper');
  const openBtn = document.getElementById('openEnvelopeBtn');
  const closeLetterBtn = document.getElementById('closeLetterBtn');
  const printBtn = document.getElementById('printLetterBtn');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    loadRevealEnvelope(input.value.trim());
  });

  const triggerOpen = () => openSealedEnvelope();
  wrapper?.addEventListener('click', triggerOpen);
  wrapper?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOpen();
    }
  });
  openBtn?.addEventListener('click', triggerOpen);

  closeLetterBtn?.addEventListener('click', () => {
    document.getElementById('revealedLetterWrap')?.classList.add('hidden');
    document.getElementById('envelopeStage')?.classList.remove('hidden');
    document.getElementById('envelopeWrapper')?.classList.remove('opening', 'fading-out');
  });

  printBtn?.addEventListener('click', () => window.print());

  // Only load automatically if ?app=PJU70-xxxxx is explicitly in the URL
  const params = new URLSearchParams(window.location.search);
  const queryApp = params.get('app');
  if (queryApp) {
    input.value = queryApp;
    loadRevealEnvelope(queryApp);
  }
}

async function loadRevealEnvelope(query) {
  const errEl = document.getElementById('revealErrorMsg');
  const stageEl = document.getElementById('envelopeStage');
  const letterWrap = document.getElementById('revealedLetterWrap');
  errEl.classList.add('hidden');
  letterWrap.classList.add('hidden');

  if (!query) {
    errEl.textContent = 'กรุณากรอกรหัสใบสมัคร (PJU70-xxxxx) หรือเลขประจำตัวประชาชน 13 หลัก';
    errEl.classList.remove('hidden');
    stageEl.classList.add('hidden');
    return;
  }

  const norm = query.toUpperCase().replace(/\s+/g, '');
  let found = cachedApplications.find((a) => a.appId.toUpperCase() === norm || a.citizenId === norm);

  if (!found && useSupabase && sbClient) {
    try {
      const { data } = await sbClient
        .from('pju_applications')
        .select('*')
        .or(`app_id.ilike.${norm},citizen_id.eq.${norm}`)
        .limit(1);
      if (data && data[0]) {
        found = mapSupabaseRow(data[0]);
      }
    } catch {}
  } else if (!found && apiAvailable) {
    try {
      const res = await fetch(`/api/applications/${encodeURIComponent(norm)}`);
      if (res.ok) {
        const json = await res.json();
        found = json.application;
      }
    } catch {}
  }

  if (!found) {
    errEl.textContent = `ไม่พบซองเอกสารประกาศผลสำหรับ "${query}" กรุณาตรวจสอบรหัสใบสมัครหรือยื่นสมัครในหน้าสมัครเข้าศึกษา`;
    errEl.classList.remove('hidden');
    stageEl.classList.add('hidden');
    return;
  }

  activeRevealApp = found;
  document.getElementById('envRecipientName').textContent = `${found.prefix}${found.fullName}`;
  document.getElementById('envRecipientMeta').textContent = `รหัสใบสมัคร ${found.appId} · ${found.faculty}`;
  document.getElementById('envelopeWrapper').classList.remove('opening');
  stageEl.classList.remove('hidden');
}

function openSealedEnvelope() {
  if (!activeRevealApp) return;
  const wrapper = document.getElementById('envelopeWrapper');
  if (wrapper.classList.contains('opening')) return;

  wrapper.classList.add('opening');

  setTimeout(() => {
    wrapper.classList.add('fading-out');
  }, 1250);

  setTimeout(() => {
    renderOfficialLetter(activeRevealApp);
    document.getElementById('envelopeStage').classList.add('hidden');
    document.getElementById('revealedLetterWrap').classList.remove('hidden');
    wrapper.classList.remove('opening', 'fading-out');
    if (Number(activeRevealApp.stage) >= 3) {
      launchCelebrationConfetti();
    }
  }, 1620);
}

function renderOfficialLetter(app) {
  const letterEl = document.getElementById('officialLetter');
  const stageNum = Number(app.stage);

  let bannerClass = 'pending';
  let bannerTitle = 'อยู่ระหว่างการพิจารณาผลการคัดเลือก';
  let bannerSub = 'คณะกรรมการประจำคณะกำลังตรวจสอบแฟ้มสะสมผลงานและคุณสมบัติของท่าน';
  let bodyText = `มหาวิทยาลัยพ่อโจได้รับใบสมัครและแฟ้มสะสมผลงานของ <strong>${escapeHtml(app.prefix + app.fullName)}</strong> เรียบร้อยแล้ว ขณะนี้เอกสารของท่านอยู่ในขั้นตอนการพิจารณาของคณะกรรมการคัดเลือก กรุณาติดตามประกาศผลอย่างเป็นทางการอีกครั้ง`;

  if (stageNum === 4) {
    bannerClass = 'admitted';
    bannerTitle = 'ขอแสดงความยินดี ท่านผ่านการคัดเลือกเข้าศึกษา';
    bannerSub = 'ผู้มีสิทธิ์เข้าศึกษาต่อระดับปริญญาตรี มหาวิทยาลัยพ่อโจ ประจำปีการศึกษา 2570';
    bodyText = `ตามที่ <strong>${escapeHtml(app.prefix + app.fullName)}</strong> ได้ยื่นสมัครเข้าศึกษาและเข้ารับการประเมินคัดเลือกในระบบ TCAS 70 คณะกรรมการคัดเลือกมหาวิทยาลัยพ่อโจมีมติเห็นชอบให้ท่าน <strong>ผ่านการคัดเลือกเข้าศึกษาต่อ</strong> ในคณะและสาขาวิชาดังรายละเอียดด้านล่างนี้ ขอต้อนรับท่านเข้าสู่รั้วมหาวิทยาลัยพ่อโจ`;
  } else if (stageNum === 3) {
    bannerClass = 'interview';
    bannerTitle = 'ผ่านการคัดเลือกแฟ้มสะสมผลงาน — มีสิทธิ์สอบสัมภาษณ์';
    bannerSub = 'กรุณาเข้ารับการสอบสัมภาษณ์ตามวัน เวลา และสถานที่ที่คณะกำหนด';
    bodyText = `คณะกรรมการคัดเลือกมหาวิทยาลัยพ่อโจได้พิจารณาแฟ้มสะสมผลงานของ <strong>${escapeHtml(app.prefix + app.fullName)}</strong> แล้ว มีมติเห็นชอบให้ท่าน <strong>มีสิทธิ์เข้าสอบสัมภาษณ์</strong> เพื่อคัดเลือกเข้าศึกษาต่อในระดับปริญญาตรี กรุณาเตรียมบัตรประจำตัวประชาชนและแฟ้มสะสมผลงานตามกำหนดการด้านล่าง`;
  }

  const interviewRow = stageNum >= 3 && (app.interviewDate || app.interviewLocation)
    ? `<tr><td>กำหนดการสอบสัมภาษณ์</td><td>${escapeHtml(app.interviewDate || '-')} · ${escapeHtml(app.interviewLocation || '-')}</td></tr>`
    : '';
  const scoreRow = app.reviewScore !== null && app.reviewScore !== undefined
    ? `<tr><td>คะแนนประเมินพอร์ตโฟลิโอ</td><td><strong>${escapeHtml(app.reviewScore)} / 100 คะแนน</strong></td></tr>`
    : '';
  const noteRow = app.reviewNote
    ? `<tr><td>ความเห็นคณะกรรมการ</td><td>${escapeHtml(app.reviewNote)}</td></tr>`
    : '';

  letterEl.innerHTML = `
    <div class="letter-head">
      <div class="letter-head-brand">
        <img src="assets/phorjo-logo.svg?v=purple" alt="ตราประจำมหาวิทยาลัยพ่อโจ" width="54" height="54" />
        <div>
          <h2>มหาวิทยาลัยพ่อโจ</h2>
          <span>สำนักบริหารและพัฒนาวิชาการ · PHORJO UNIVERSITY</span>
        </div>
      </div>
      <div class="letter-doc-meta">
        <div><strong>เลขที่อ้างอิง:</strong> ${escapeHtml(app.appId)}</div>
        <div>ปีการศึกษา 2570</div>
      </div>
    </div>

    <div class="letter-result-banner ${bannerClass}">
      <h3>${bannerTitle}</h3>
      <p style="font-size:0.9rem; opacity:0.92;">${bannerSub}</p>
    </div>

    <p class="letter-body-text">${bodyText}</p>

    <table class="letter-details-table">
      <tr><td>ชื่อ – นามสกุล</td><td><strong>${escapeHtml(app.prefix + app.fullName)}</strong></td></tr>
      <tr><td>รหัสใบสมัคร</td><td>${escapeHtml(app.appId)}</td></tr>
      <tr><td>รอบ / โครงการที่สมัคร</td><td>${escapeHtml(app.round)}</td></tr>
      <tr><td>คณะ / วิทยาลัย</td><td>${escapeHtml(app.faculty)}</td></tr>
      <tr><td>สาขาวิชา</td><td>${escapeHtml(app.major)}</td></tr>
      <tr><td>สถานศึกษาเดิม / GPAX</td><td>${escapeHtml(app.school)} (GPAX ${escapeHtml(app.gpax)})</td></tr>
      ${interviewRow}
      ${scoreRow}
      ${noteRow}
    </table>

    <div class="letter-signature">
      <div class="sig-line">ศ.ดร.พ่อโจ ภักดีเกษตร</div>
      <div>(ศาสตราจารย์ ดร.พ่อโจ ภักดีเกษตร)</div>
      <div style="color:var(--ink-500); font-size:0.86rem;">อธิการบดีมหาวิทยาลัยพ่อโจ</div>
    </div>
  `;
}

function launchCelebrationConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#51237d', '#7543a6', '#c4b5fd', '#2a1044', '#e4ddf0'];
  const pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 140,
    w: 6 + Math.random() * 6,
    h: 10 + Math.random() * 6,
    vx: (Math.random() - 0.5) * 3.5,
    vy: 2.5 + Math.random() * 4,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.14,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frames = 0;
  function tick() {
    frames++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (frames < 170) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}
