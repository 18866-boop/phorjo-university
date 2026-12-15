/* =========================================================================
   Phorjo University (มหาวิทยาลัยพ่อโจ) — Interactive Portal Script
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
    id: 'p1',
    initials: 'พจ',
    color: 'linear-gradient(135deg, #3b0764, #6d28d9)',
    name: 'ศ.ดร.พ่อโจ ภักดีเกษตร',
    role: 'อธิการบดีมหาวิทยาลัยพ่อโจ',
    dept: 'คณะผู้บริหาร',
    expertise: 'นโยบายเกษตรยั่งยืน การบริหารอุดมศึกษา และนวัตกรรมสีเขียว',
    education: 'Ph.D. in Agricultural Systems, Kyoto University, Japan',
    email: 'president@pju.ac.th',
    office: 'อาคารสำนักงานอธิการบดี ชั้น 5 ห้อง 501',
    bio: 'ผู้ริเริ่มก่อตั้งมหาวิทยาลัยพ่อโจด้วยวิสัยทัศน์สร้างมหาวิทยาลัยนักปฏิบัติที่ทันสมัย ผสมผสานภูมิปัญญาเกษตรไทยกับเทคโนโลยีโลกยุคใหม่'
  },
  {
    id: 'p2',
    initials: 'วพ',
    color: 'linear-gradient(135deg, #4c1d95, #7c3aed)',
    name: 'รศ.ดร.วิภาดา พัฒนากูล',
    role: 'รองอธิการบดีฝ่ายวิชาการและรับสมัคร',
    dept: 'คณะผู้บริหาร',
    expertise: 'การพัฒนาหลักสูตรยุคใหม่ ระบบ TCAS และการเรียนรู้เชิงปฏิบัติ',
    education: 'Ph.D. in Higher Education Innovation, University of Melbourne',
    email: 'academic@pju.ac.th',
    office: 'อาคารอำนวยการ ชั้น 3 ห้อง 304',
    bio: 'ดูแลมาตรฐานหลักสูตรทั้ง 8 คณะ และกำกับดูแลระบบการรับสมัครนักศึกษา TCAS เพื่อเปิดโอกาสทางการศึกษาอย่างเท่าเทียม'
  },
  {
    id: 'p3',
    initials: 'สช',
    color: 'linear-gradient(135deg, #581c87, #8b5cf6)',
    name: 'ผศ.ดร.สมชาย ใจสะอาด',
    role: 'รองอธิการบดีฝ่ายวิจัยและนวัตกรรมสีเขียว',
    dept: 'คณะผู้บริหาร',
    expertise: 'เกษตรแม่นยำ IoT ในแปลงปลูก และเศรษฐกิจชีวภาพหมุนเวียน',
    education: 'Ph.D. in Precision Agriculture, Wageningen University, Netherlands',
    email: 'research@pju.ac.th',
    office: 'อาคารศูนย์นวัตกรรมพ่อโจ ชั้น 2',
    bio: 'ผู้นำโครงการ Smart Farm 1,200 ไร่ และผลักดันงานวิจัยของนักศึกษาสู่สตาร์ทอัพเกษตรจริง'
  },
  {
    id: 'p4',
    initials: 'กน',
    color: 'linear-gradient(135deg, #5b21b6, #9333ea)',
    name: 'รศ.ดร.กนกพร ศรีล้านนา',
    role: 'คณบดีคณะเกษตรนวัตกรรมและอาหาร',
    dept: 'เกษตรนวัตกรรม',
    expertise: 'การปรับปรุงพันธุ์พืชเมืองหนาว และเทคโนโลยีแปรรูปอาหารฟังก์ชัน',
    education: 'Ph.D. in Plant Science, UC Davis, USA',
    email: 'kanokporn@pju.ac.th',
    office: 'อาคารเกษตรนวัตกรรม ห้อง 201',
    bio: 'นักวิจัยดีเด่นด้านพืชเศรษฐกิจภาคเหนือ ที่ปรึกษาโครงการโรงเรือนอัจฉริยะและห้องแล็บอาหารปลอดภัย'
  },
  {
    id: 'p5',
    initials: 'ธน',
    color: 'linear-gradient(135deg, #312e81, #6366f1)',
    name: 'ผศ.ดร.ธนกฤต เทพดิจิทัล',
    role: 'คณบดีคณะวิทยาศาสตร์และเทคโนโลยีดิจิทัล',
    dept: 'วิทย์-ดิจิทัล',
    expertise: 'Artificial Intelligence, Computer Vision และ Data Science',
    education: 'Ph.D. in Computer Science, Imperial College London',
    email: 'thanakrit@pju.ac.th',
    office: 'อาคารเทคโนโลยีดิจิทัล ชั้น 4 ห้อง 402',
    bio: 'ผู้พัฒนาแพลตฟอร์ม AI วิเคราะห์โรคพืชและอาจารย์ที่ปรึกษาชมรมเขียนโปรแกรมและ Hackathon ของมหาวิทยาลัย'
  },
  {
    id: 'p6',
    initials: 'ปว',
    color: 'linear-gradient(135deg, #6b21a8, #a855f7)',
    name: 'รศ.ดร.ปวีณ วิศวกรรักษ์',
    role: 'คณบดีคณะวิศวกรรมศาสตร์และอุตสาหกรรมเกษตร',
    dept: 'วิศวกรรมศาสตร์',
    expertise: 'หุ่นยนต์เกษตรอัตโนมัติ โดรนพ่นสารแม่นยำ และระบบควบคุมอัจฉริยะ',
    education: 'Ph.D. in Robotics Engineering, Tokyo Institute of Technology',
    email: 'paween@pju.ac.th',
    office: 'อาคารปฏิบัติการวิศวกรรม ห้อง 105',
    bio: 'โค้ชทีมนักศึกษาพ่อโจเจ้าของรางวัลชนะเลิศโดรนเกษตรอัตโนมัติระดับอาเซียน'
  },
  {
    id: 'p7',
    initials: 'นภ',
    color: 'linear-gradient(135deg, #701a75, #a21caf)',
    name: 'ผศ.ดร.นภัสสร การค้าเจริญ',
    role: 'คณบดีคณะบริหารธุรกิจและการประกอบการ',
    dept: 'บริหารธุรกิจ',
    expertise: 'สตาร์ทอัพเกษตร การตลาดดิจิทัล และการสร้างแบรนด์ชุมชนสู่ตลาดโลก',
    education: 'Ph.D. in Business Administration, Chulalongkorn University',
    email: 'napassorn@pju.ac.th',
    office: 'อาคารบริหารธุรกิจ ชั้น 3 ห้อง 301',
    bio: 'ผลักดันโครงการ Phorjo Startup Incubator ช่วยให้นักศึกษาสร้างธุรกิจจริงตั้งแต่ยังเรียนไม่จบ'
  },
  {
    id: 'p8',
    initials: 'อภ',
    color: 'linear-gradient(135deg, #4338ca, #7c3aed)',
    name: 'อ.ดร.อภิวัฒน์ ปฐพีรักษ์',
    role: 'อาจารย์ประจำสาขาเกษตรแม่นยำและสมาร์ทฟาร์ม',
    dept: 'เกษตรนวัตกรรม',
    expertise: 'ระบบน้ำอัจฉริยะ Hydroponics และเซนเซอร์วิเคราะห์ดิน',
    education: 'ปร.ด. เกษตรศาสตร์, มหาวิทยาลัยเกษตรศาสตร์',
    email: 'apiwat@pju.ac.th',
    office: 'ศูนย์เรียนรู้โรงเรือนอัจฉริยะ ห้อง 102',
    bio: 'อาจารย์สายลงมือปฏิบัติที่พานักศึกษาสร้างโรงเรือนควบคุมผ่านมือถือด้วยงบประมาณที่เกษตรกรจับต้องได้'
  },
  {
    id: 'p9',
    initials: 'ชญ',
    color: 'linear-gradient(135deg, #3b0764, #7e22ce)',
    name: 'อ.ชญานิศ โค้ดสร้างสรรค์',
    role: 'อาจารย์ประจำสาขาวิทยาการคอมพิวเตอร์และ AI',
    dept: 'วิทย์-ดิจิทัล',
    expertise: 'Full-Stack Web Development, UX/UI Design และ Cloud Systems',
    education: 'วท.ม. วิทยาการคอมพิวเตอร์, มหาวิทยาลัยเชียงใหม่',
    email: 'chayanis@pju.ac.th',
    office: 'อาคารเทคโนโลยีดิจิทัล ชั้น 3 ห้อง 310',
    bio: 'ผู้ดูแลรายวิชาพัฒนาเว็บและแอปพลิเคชัน พร้อมให้คำปรึกษาน้องๆ ที่เตรียมยื่นพอร์ตสายไอที'
  },
  {
    id: 'p10',
    initials: 'กษ',
    color: 'linear-gradient(135deg, #4c1d95, #9333ea)',
    name: 'ผศ.กษิดิศ กลไกนวัตกรรม',
    role: 'หัวหน้าสาขาวิศวกรรมพลังงานและระบบอัตโนมัติ',
    dept: 'วิศวกรรมศาสตร์',
    expertise: 'โซลาร์เซลล์เพื่อการเกษตร Microgrid และระบบประหยัดพลังงาน',
    education: 'วศ.ม. วิศวกรรมไฟฟ้า, มจธ.',
    email: 'kasidit@pju.ac.th',
    office: 'อาคารปฏิบัติการวิศวกรรม ห้อง 208',
    bio: 'เชี่ยวชาญการออกแบบระบบพลังงานสะอาดสำหรับฟาร์มและชุมชนต้นแบบปลอดคาร์บอน'
  },
  {
    id: 'p11',
    initials: 'มธ',
    color: 'linear-gradient(135deg, #581c87, #a855f7)',
    name: 'อ.เมธาวี การตลาดใหม่',
    role: 'อาจารย์ประจำสาขาการตลาดดิจิทัลและอีคอมเมิร์ซ',
    dept: 'บริหารธุรกิจ',
    expertise: 'Content Marketing, Live Commerce และ Digital Branding',
    education: 'บธ.ม. การตลาด, มหาวิทยาลัยธรรมศาสตร์',
    email: 'methawee@pju.ac.th',
    office: 'อาคารบริหารธุรกิจ ชั้น 2 ห้อง 212',
    bio: 'ที่ปรึกษาด้านการขายออนไลน์และปั้นแบรนด์สินค้าเกษตรอินทรีย์ของนักศึกษาพ่อโจ'
  },
  {
    id: 'p12',
    initials: 'พช',
    color: 'linear-gradient(135deg, #2b0c4e, #7c3aed)',
    name: 'คุณพัชรี ยินดีต้อนรับ',
    role: 'หัวหน้างานรับสมัครนักศึกษาและแนะแนว (TCAS)',
    dept: 'งานรับสมัครและทะเบียน',
    expertise: 'การยื่นพอร์ต TCAS 70 การเทียบโอนหน่วยกิต และทุนการศึกษา',
    education: 'ศศ.ม. การบริหารการศึกษา, มหาวิทยาลัยเชียงใหม่',
    email: 'admission@pju.ac.th',
    office: 'สำนักบริหารและพัฒนาวิชาการ ชั้น 1 เคาน์เตอร์รับสมัคร',
    bio: 'พร้อมตอบทุกคำถามเรื่องเกณฑ์การรับสมัคร การจัดทำแฟ้มสะสมผลงาน และการขอรับทุนการศึกษาของมหาวิทยาลัยพ่อโจ'
  }
];

const STORAGE_KEY = 'pju_tcas70_applications_v1';
const AUTH_SESSION_KEY = 'pju_auth_session_v1';
const LOCAL_USERS_KEY = 'pju_local_users_v1';

const DEMO_USER = {
  prefix: 'นาย',
  fullName: 'ต้นกล้า พ่อโจรักโลก',
  citizenId: '1509900123456',
  email: 'tonkla.pju@example.com',
  phone: '089-123-4567',
  school: 'โรงเรียนสันทรายวิทยาคม'
};

const SAMPLE_APPLICATION = {
  appId: 'PJU70-00001',
  round: 'รอบที่ 1 Portfolio (แฟ้มสะสมผลงาน)',
  faculty: 'คณะเกษตรนวัตกรรมและอาหาร',
  major: 'เกษตรแม่นยำและสมาร์ทฟาร์ม (วท.บ.)',
  prefix: 'นาย',
  fullName: 'ต้นกล้า พ่อโจรักษ์โลก',
  citizenId: '1509900123456',
  email: 'tonkla.pju@example.com',
  phone: '089-123-4567',
  gpax: '3.68',
  school: 'โรงเรียนสันทรายวิทยาคม',
  scholarship: 'ทุนนวัตกรลูกพ่อโจ (เรียนดี/ผลงานเด่น)',
  portfolioFileName: 'Portfolio_Tonkla_SmartFarm.pdf',
  portfolioFileSize: '4.2 MB',
  portfolioUrl: 'https://drive.google.com/example-portfolio',
  statement: 'มีความสนใจด้านเซนเซอร์เกษตรอัจฉริยะและเคยทำโครงงานโรงเรือนควบคุมความชื้นอัตโนมัติระดับโรงเรียน',
  submittedAt: '15 ธ.ค. 2569 09:00 น.',
  stage: 2 // 1: รับใบสมัครแล้ว, 2: กำลังตรวจพอร์ต, 3: ประกาศผลสัมภาษณ์, 4: ยืนยันสิทธิ์
};

let selectedPortfolioFile = null;
let cachedApplications = [];
let apiAvailable = false;
let currentUser = null;

// =========================================================================
// Initialize
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initHeaderEffects();
  renderFaculties('all');
  initFacultyFilters();
  renderPersonnel();
  initPersonnelControls();
  initAuthSystem();
  initAdmissionForm();
  initPortalTabs();
  initModals();
  initRealtimeDatabase();
});

// =========================================================================
// Header & Mobile Navigation
// =========================================================================
function initHeaderEffects() {
  const header = document.getElementById('siteHeader');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  });

  mobileBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// =========================================================================
// Faculties Section
// =========================================================================
function renderFaculties(category) {
  const grid = document.getElementById('facultyGrid');
  const filtered = category === 'all'
    ? FACULTIES
    : FACULTIES.filter((f) => f.category === category);

  grid.innerHTML = filtered.map((fac) => `
    <article class="faculty-card">
      <div>
        <div class="faculty-top">
          <div class="faculty-icon">${fac.icon}</div>
          <span class="faculty-code">${fac.code}</span>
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
        <button type="button" class="btn-apply-faculty" data-select-faculty="${fac.name}">
          สมัครคณะนี้
        </button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-select-faculty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const facName = btn.getAttribute('data-select-faculty');
      selectFacultyInForm(facName);
    });
  });
}

function initFacultyFilters() {
  const container = document.getElementById('facultyLevelFilters');
  container.querySelectorAll('.pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      container.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderFaculties(pill.getAttribute('data-level'));
    });
  });
}

function selectFacultyInForm(facultyName) {
  switchPortalTab('apply');
  const facSelect = document.getElementById('appFaculty');
  facSelect.value = facultyName;
  facSelect.dispatchEvent(new Event('change'));
  document.getElementById('admission').scrollIntoView({ behavior: 'smooth' });
  if (!currentUser) {
    openAuthModal('login');
  }
}

// =========================================================================
// SWU-Style Applicant Auth System (Login / Sign Up / Session)
// =========================================================================
function initAuthSystem() {
  // Restore session
  try {
    const saved = localStorage.getItem(AUTH_SESSION_KEY);
    if (saved) currentUser = JSON.parse(saved);
  } catch {}
  syncAuthUI();

  // Open auth modal triggers
  document.getElementById('headerAuthBtn')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('heroAuthBtn')?.addEventListener('click', () => openAuthModal('signup'));
  document.querySelectorAll('[data-open-auth]').forEach((btn) => {
    btn.addEventListener('click', () => openAuthModal(btn.getAttribute('data-open-auth')));
  });

  // Gate "สมัครเข้าศึกษา" CTAs if not logged in
  ['headerApplyBtn', 'heroApplyBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', (e) => {
      switchPortalTab('apply');
      if (!currentUser) {
        e.preventDefault();
        document.getElementById('admission').scrollIntoView({ behavior: 'smooth' });
        openAuthModal('login');
      }
    });
  });

  // Switch tabs inside Auth Modal
  document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    tab.addEventListener('click', () => switchAuthTab(tab.getAttribute('data-auth-tab')));
  });

  // Quick demo login buttons
  document.getElementById('quickDemoLoginBtn')?.addEventListener('click', () => {
    setLoggedInUser(DEMO_USER);
  });
  document.getElementById('modalDemoLoginBtn')?.addEventListener('click', () => {
    document.getElementById('loginIdentifier').value = DEMO_USER.citizenId;
    document.getElementById('loginPassword').value = 'pju123456';
    setLoggedInUser(DEMO_USER);
    closeAuthModal();
  });

  // Logout triggers
  document.getElementById('headerLogoutBtn')?.addEventListener('click', logoutUser);
  document.getElementById('bannerLogoutBtn')?.addEventListener('click', logoutUser);

  // Login submit
  document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('loginErrorMsg');
    errEl.classList.add('hidden');
    const identifier = document.getElementById('loginIdentifier').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!identifier || !password) {
      errEl.textContent = 'กรุณากรอกเลขประจำตัวประชาชน/อีเมล และรหัสผ่าน';
      errEl.classList.remove('hidden');
      return;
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
        setLoggedInUser(json.user);
        closeAuthModal();
        return;
      } catch {}
    }

    // Local fallback (GitHub Pages static mode)
    const users = getLocalUsers();
    const norm = identifier.toLowerCase();
    const matched = users.find(
      (u) => (u.email.toLowerCase() === norm || u.citizenId === identifier) && u.password === password
    );
    if (!matched) {
      errEl.textContent = 'ไม่พบบัญชีหรือรหัสผ่านไม่ถูกต้อง (ลองใช้บัญชีทดสอบ 1509900123456 / pju123456)';
      errEl.classList.remove('hidden');
      return;
    }
    const { password: _pw, ...safeUser } = matched;
    setLoggedInUser(safeUser);
    closeAuthModal();
  });

  // Sign Up submit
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
        closeAuthModal();
        e.target.reset();
        return;
      } catch {}
    }

    // Local fallback (GitHub Pages static mode)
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
    closeAuthModal();
    e.target.reset();
  });
}

function getLocalUsers() {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (!list.some((u) => u.citizenId === DEMO_USER.citizenId)) {
      list.push({ ...DEMO_USER, password: 'pju123456' });
      localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(list));
    }
    return list;
  } catch {
    return [{ ...DEMO_USER, password: 'pju123456' }];
  }
}

function openAuthModal(mode = 'login') {
  switchAuthTab(mode);
  document.getElementById('authModal').classList.remove('hidden');
}

function closeAuthModal() {
  document.getElementById('authModal').classList.add('hidden');
}

function switchAuthTab(mode) {
  const isLogin = mode === 'login';
  document.getElementById('authTabLogin').classList.toggle('active', isLogin);
  document.getElementById('authTabSignup').classList.toggle('active', !isLogin);
  document.getElementById('loginForm').classList.toggle('hidden', !isLogin);
  document.getElementById('signupForm').classList.toggle('hidden', isLogin);
  document.getElementById('loginErrorMsg').classList.add('hidden');
  document.getElementById('signupErrorMsg').classList.add('hidden');
}

function setLoggedInUser(user) {
  currentUser = user;
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
  syncAuthUI();
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem(AUTH_SESSION_KEY);
  syncAuthUI();
}

function syncAuthUI() {
  const headerAuthBtn = document.getElementById('headerAuthBtn');
  const headerUserPill = document.getElementById('headerUserPill');
  const headerUserName = document.getElementById('headerUserName');
  const authGate = document.getElementById('admissionAuthGate');
  const signedInBanner = document.getElementById('signedInBanner');
  const admissionForm = document.getElementById('admissionForm');

  if (currentUser) {
    headerAuthBtn?.classList.add('hidden');
    headerUserPill?.classList.remove('hidden');
    if (headerUserName) headerUserName.textContent = `👤 ${currentUser.prefix}${currentUser.fullName}`;

    authGate?.classList.add('hidden');
    signedInBanner?.classList.remove('hidden');
    admissionForm?.classList.remove('hidden');

    document.getElementById('bannerUserName').textContent = `${currentUser.prefix}${currentUser.fullName}`;
    document.getElementById('bannerUserMeta').textContent = ` (${currentUser.citizenId} · ${currentUser.school})`;

    // Auto-fill application profile fields (like SWU Admission)
    document.getElementById('appPrefix').value = currentUser.prefix || 'นาย';
    document.getElementById('appFullName').value = currentUser.fullName || '';
    document.getElementById('appCitizenId').value = currentUser.citizenId || '';
    document.getElementById('appEmail').value = currentUser.email || '';
    document.getElementById('appPhone').value = currentUser.phone || '';
    document.getElementById('appSchool').value = currentUser.school || '';
  } else {
    headerAuthBtn?.classList.remove('hidden');
    headerUserPill?.classList.add('hidden');
    authGate?.classList.remove('hidden');
    signedInBanner?.classList.add('hidden');
    admissionForm?.classList.add('hidden');
  }
}

// =========================================================================
// Personnel Directory
// =========================================================================
let currentDeptFilter = 'all';
let currentPersonnelQuery = '';

function renderPersonnel() {
  const grid = document.getElementById('personnelGrid');
  const emptyEl = document.getElementById('personnelEmpty');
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
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  grid.innerHTML = filtered.map((p) => `
    <article class="person-card">
      <div class="person-avatar" style="background: ${p.color};">${p.initials}</div>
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

  searchInput.addEventListener('input', (e) => {
    currentPersonnelQuery = e.target.value;
    renderPersonnel();
  });

  deptContainer.querySelectorAll('.pill').forEach((pill) => {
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
      <div class="person-avatar" style="background: ${person.color}; margin-bottom: 0; width: 72px; height: 72px; flex-shrink: 0;">
        ${person.initials}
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
// Admission & Portfolio Portal
// =========================================================================
function initPortalTabs() {
  document.querySelectorAll('[data-portal-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchPortalTab(btn.getAttribute('data-portal-tab'));
    });
  });

  document.querySelectorAll('[data-tab-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      switchPortalTab(link.getAttribute('data-tab-jump'));
    });
  });

  document.getElementById('trackSearchBtn').addEventListener('click', () => {
    const query = document.getElementById('trackInput').value.trim();
    searchApplicationStatus(query);
  });

  document.getElementById('trackInput').addEventListener('keydown', (e) => {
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
    admin: { btn: document.getElementById('tabAdminBtn'), panel: document.getElementById('panelAdmin') }
  };

  Object.entries(tabs).forEach(([key, pair]) => {
    const active = key === tabName;
    if (pair.btn) {
      pair.btn.classList.toggle('active', active);
      pair.btn.setAttribute('aria-selected', String(active));
    }
    if (pair.panel) {
      pair.panel.classList.toggle('active', active);
    }
  });
}

function initAdmissionForm() {
  const facSelect = document.getElementById('appFaculty');
  const majorSelect = document.getElementById('appMajor');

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
    majorSelect.innerHTML = '<option value="">-- เลือกสาขาวิชา --</option>';
    chosen.majors.forEach((m) => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = m;
      majorSelect.appendChild(opt);
    });
  });

  // File Dropzone
  const dropzone = document.getElementById('portfolioDropzone');
  const fileInput = document.getElementById('portfolioFile');
  const selectFileBtn = document.getElementById('selectFileBtn');
  const removeFileBtn = document.getElementById('removeFileBtn');

  selectFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.click();
  });

  dropzone.addEventListener('click', () => {
    if (!selectedPortfolioFile) fileInput.click();
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files[0]) {
      handleSelectedFile(fileInput.files[0]);
    }
  });

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleSelectedFile(e.dataTransfer.files[0]);
    }
  });

  removeFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    clearSelectedFile();
  });

  // Form Submission
  const form = document.getElementById('admissionForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleAdmissionSubmit(form);
  });
}

function handleSelectedFile(file) {
  const maxBytes = 20 * 1024 * 1024;
  const errEl = document.getElementById('formErrorMsg');
  if (file.size > maxBytes) {
    errEl.textContent = 'ขนาดไฟล์พอร์ตโฟลิโอเกิน 20 MB กรุณาย่อขนาดไฟล์แล้วลองใหม่อีกครั้ง';
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');
  selectedPortfolioFile = file;
  document.getElementById('fileNameDisplay').textContent = file.name;
  document.getElementById('fileSizeDisplay').textContent = formatFileSize(file.size);
  document.getElementById('uploadPlaceholder').classList.add('hidden');
  document.getElementById('uploadPreview').classList.remove('hidden');
}

function clearSelectedFile() {
  selectedPortfolioFile = null;
  document.getElementById('portfolioFile').value = '';
  document.getElementById('uploadPlaceholder').classList.remove('hidden');
  document.getElementById('uploadPreview').classList.add('hidden');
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

  if (!faculty || !major) {
    return showFormError('กรุณาเลือกคณะและสาขาวิชาที่ต้องการสมัคร');
  }
  if (!fullName || !email || !phone || !school) {
    return showFormError('กรุณากรอกข้อมูลส่วนตัวและโรงเรียนเดิมให้ครบถ้วน');
  }
  if (citizenId.length !== 13) {
    return showFormError('กรุณากรอกเลขประจำตัวประชาชนให้ครบ 13 หลัก (ตัวเลขเท่านั้น)');
  }
  const gpaxNum = parseFloat(gpax);
  if (isNaN(gpaxNum) || gpaxNum < 0 || gpaxNum > 4) {
    return showFormError('กรุณากรอกเกรดเฉลี่ยสะสม (GPAX) ระหว่าง 0.00 – 4.00');
  }
  if (round.includes('Portfolio') && !selectedPortfolioFile && !portfolioUrl) {
    return showFormError('สำหรับการสมัครรอบ Portfolio กรุณาอัปโหลดไฟล์พอร์ตโฟลิโอ หรือระบุลิงก์ผลงานอย่างน้อย 1 ช่องทาง');
  }
  if (!consent) {
    return showFormError('กรุณาติ๊กยืนยันความถูกต้องของข้อมูลก่อนส่งใบสมัคร');
  }

  const payload = {
    round,
    faculty,
    major,
    prefix,
    fullName,
    citizenId,
    email,
    phone,
    gpax: gpaxNum.toFixed(2),
    school,
    scholarship,
    portfolioFileName: selectedPortfolioFile ? selectedPortfolioFile.name : 'แนบผ่านลิงก์ผลงานออนไลน์',
    portfolioFileSize: selectedPortfolioFile ? formatFileSize(selectedPortfolioFile.size) : '-',
    portfolioUrl,
    statement,
    submittedAt: new Date().toLocaleString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  };

  let appRecord;
  if (apiAvailable) {
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!res.ok) {
        return showFormError(json.error || 'เกิดข้อผิดพลาดในการบันทึกใบสมัครลงฐานข้อมูล');
      }
      appRecord = json.application;
      upsertCachedApplication(appRecord);
    } catch {
      return showFormError('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ฐานข้อมูลได้ กรุณาลองใหม่อีกครั้ง');
    }
  } else {
    const randomCode = Math.floor(10000 + Math.random() * 89999);
    appRecord = { ...payload, appId: `PJU70-${randomCode}`, stage: 1 };
    saveApplicationLocal(appRecord);
    upsertCachedApplication(appRecord);
  }

  renderSavedApplications();
  renderAdminTable();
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

// =========================================================================
// Realtime SQLite Database API + SSE + Local Fallback
// =========================================================================
async function initRealtimeDatabase() {
  const badge = document.getElementById('dbStatusBadge');
  try {
    const res = await fetch('/api/applications');
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    apiAvailable = true;
    cachedApplications = json.applications || [];
    if (badge) {
      badge.innerHTML = '<span class="live-dot"></span> เชื่อมต่อฐานข้อมูล SQLite (Free DB) · ออนไลน์ Realtime';
    }
    renderSavedApplications();
    renderAdminTable();
    connectSSE();
  } catch {
    apiAvailable = false;
    ensureSampleApplication();
    cachedApplications = getSavedApplicationsLocal();
    if (badge) {
      badge.innerHTML = '<span class="live-dot" style="background:#d4a017;"></span> โหมดออฟไลน์ (LocalStorage)';
    }
    renderSavedApplications();
    renderAdminTable();
  }
}

function connectSSE() {
  if (typeof EventSource === 'undefined') return;
  const es = new EventSource('/api/events');

  es.addEventListener('application_created', (event) => {
    try {
      const record = JSON.parse(event.data);
      upsertCachedApplication(record);
      renderSavedApplications();
      renderAdminTable();
    } catch {}
  });

  es.addEventListener('application_updated', (event) => {
    try {
      const record = JSON.parse(event.data);
      upsertCachedApplication(record);
      renderSavedApplications();
      renderAdminTable();
      // If currently viewing this application in the tracker, refresh live!
      const currentTrack = document.getElementById('trackInput')?.value.trim().toUpperCase();
      if (currentTrack && (currentTrack === record.appId.toUpperCase() || currentTrack === record.citizenId)) {
        searchApplicationStatus(currentTrack);
      }
    } catch {}
  });
}

function upsertCachedApplication(record) {
  const idx = cachedApplications.findIndex((a) => a.appId === record.appId);
  if (idx >= 0) {
    cachedApplications[idx] = record;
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

function ensureSampleApplication() {
  const apps = getSavedApplicationsLocal();
  if (!apps.some((a) => a.appId === SAMPLE_APPLICATION.appId)) {
    apps.push(SAMPLE_APPLICATION);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  }
}

function saveApplicationLocal(record) {
  const apps = getSavedApplicationsLocal();
  apps.unshift(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
}

function getSavedApplications() {
  return cachedApplications;
}

function renderSavedApplications() {
  const apps = getSavedApplications();
  document.getElementById('savedAppsCount').textContent = apps.length;
  const adminTotal = document.getElementById('adminTotalCount');
  if (adminTotal) adminTotal.textContent = apps.length;
  const listEl = document.getElementById('savedAppsList');

  listEl.innerHTML = apps.map((a) => `
    <div class="saved-app-item" data-view-app="${a.appId}">
      <div>
        <strong>${escapeHtml(a.appId)} · ${escapeHtml(a.prefix + a.fullName)}</strong>
        <span>${escapeHtml(a.faculty)} — ${escapeHtml(a.major)}</span>
      </div>
      <span class="round-status status-open">ดูสถานะ</span>
    </div>
  `).join('');

  listEl.querySelectorAll('[data-view-app]').forEach((item) => {
    item.addEventListener('click', () => {
      const id = item.getAttribute('data-view-app');
      document.getElementById('trackInput').value = id;
      searchApplicationStatus(id);
    });
  });
}

function renderAdminTable() {
  const tbody = document.getElementById('adminTableBody');
  if (!tbody) return;
  const apps = getSavedApplications();

  tbody.innerHTML = apps.map((a) => `
    <tr>
      <td><strong style="color:var(--green-800); font-family:'Inter',sans-serif;">${escapeHtml(a.appId)}</strong><br/><small style="color:var(--ink-300);">${escapeHtml(a.submittedAt)}</small></td>
      <td><strong>${escapeHtml(a.prefix + a.fullName)}</strong><br/><small style="color:var(--ink-500);">${escapeHtml(a.school)}</small></td>
      <td>${escapeHtml(a.faculty)}<br/><small style="color:var(--ink-500);">${escapeHtml(a.major)}</small></td>
      <td><strong>GPAX ${escapeHtml(a.gpax)}</strong><br/><small style="color:var(--ink-500);">${escapeHtml(a.portfolioFileName)}</small></td>
      <td>
        <select class="stage-select" data-stage-app="${escapeHtml(a.appId)}" aria-label="เปลี่ยนสถานะ ${escapeHtml(a.appId)}">
          <option value="1" ${Number(a.stage) === 1 ? 'selected' : ''}>1. ส่งใบสมัครแล้ว</option>
          <option value="2" ${Number(a.stage) === 2 ? 'selected' : ''}>2. กำลังตรวจพอร์ต</option>
          <option value="3" ${Number(a.stage) === 3 ? 'selected' : ''}>3. ประกาศสิทธิ์สัมภาษณ์</option>
          <option value="4" ${Number(a.stage) === 4 ? 'selected' : ''}>4. ยืนยันสิทธิ์เข้าศึกษา</option>
        </select>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('[data-stage-app]').forEach((sel) => {
    sel.addEventListener('change', async () => {
      const appId = sel.getAttribute('data-stage-app');
      const stage = Number(sel.value);
      if (apiAvailable) {
        try {
          const res = await fetch(`/api/applications/${encodeURIComponent(appId)}/stage`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ stage })
          });
          if (res.ok) {
            const json = await res.json();
            upsertCachedApplication(json.application);
          }
        } catch {}
      } else {
        const idx = cachedApplications.findIndex((x) => x.appId === appId);
        if (idx >= 0) cachedApplications[idx].stage = stage;
      }
    });
  });
}

function searchApplicationStatus(query) {
  const container = document.getElementById('trackResultContainer');
  if (!query) {
    container.innerHTML = '<div class="form-error-msg" style="margin-bottom:20px;">กรุณากรอกรหัสใบสมัคร หรือเลขประจำตัวประชาชน 13 หลัก</div>';
    return;
  }

  const normalized = query.toUpperCase().replace(/\s+/g, '');
  const apps = getSavedApplications();
  const found = apps.find(
    (a) => a.appId.toUpperCase() === normalized || a.citizenId === normalized
  );

  if (!found) {
    container.innerHTML = `
      <div class="form-error-msg" style="margin-bottom:20px;">
        ไม่พบข้อมูลใบสมัครสำหรับ "${escapeHtml(query)}" กรุณาตรวจสอบรหัสใบสมัครอีกครั้ง หรือลองใช้รหัสตัวอย่าง PJU70-00001
      </div>
    `;
    return;
  }

  const stages = [
    { step: 1, title: '1. ส่งใบสมัครแล้ว', desc: 'ระบบได้รับข้อมูลและพอร์ตโฟลิโอเรียบร้อย' },
    { step: 2, title: '2. ตรวจเอกสาร/พอร์ต', desc: 'คณะกรรมการสาขากำลังพิจารณาผลงาน' },
    { step: 3, title: '3. ประกาศสิทธิ์สัมภาษณ์', desc: 'ประกาศรายชื่อผู้มีสิทธิ์สอบสัมภาษณ์' },
    { step: 4, title: '4. ยืนยันสิทธิ์เข้าศึกษา', desc: 'ขึ้นทะเบียนเป็นนักศึกษาใหม่ ม.พ่อโจ' }
  ];

  container.innerHTML = `
    <div class="status-card">
      <div class="status-card-header">
        <div>
          <span class="app-code-badge">${escapeHtml(found.appId)}</span>
          <h3 style="font-family:var(--font-heading); margin-top:8px; color:var(--green-900);">
            ${escapeHtml(found.prefix + found.fullName)}
          </h3>
          <div style="font-size:0.88rem; color:var(--ink-700);">
            ${escapeHtml(found.faculty)} · สาขา${escapeHtml(found.major)}
          </div>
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
          return `
            <div class="stepper-item ${cls}">
              <strong>${icon}${s.title}</strong>
              <span style="color:var(--ink-500);">${s.desc}</span>
            </div>
          `;
        }).join('')}
      </div>

      <div style="font-size:0.84rem; color:var(--ink-700); display:flex; gap:18px; flex-wrap:wrap;">
        <span><strong>โรงเรียนเดิม:</strong> ${escapeHtml(found.school)}</span>
        <span><strong>GPAX:</strong> ${escapeHtml(found.gpax)}</span>
        <span><strong>ทุนการศึกษา:</strong> ${escapeHtml(found.scholarship)}</span>
      </div>
    </div>
  `;
}

function openReceiptModal(record) {
  const modal = document.getElementById('receiptModal');
  const body = document.getElementById('receiptModalBody');

  body.innerHTML = `
    <div class="receipt-banner">
      <div class="receipt-check">✅</div>
      <h3 id="receiptTitle" style="font-family:var(--font-heading); font-size:1.25rem; margin-bottom:4px;">
        ยื่นใบสมัครและพอร์ตโฟลิโอสำเร็จ!
      </h3>
      <p style="font-size:0.88rem; color:#d9f2e4;">รหัสใบสมัครของคุณคือ <strong style="color:#F2C94C; font-size:1.08rem;">${escapeHtml(record.appId)}</strong></p>
    </div>

    <div class="receipt-summary">
      <div><strong>ชื่อ-นามสกุล:</strong> ${escapeHtml(record.prefix + record.fullName)}</div>
      <div><strong>รอบที่สมัคร:</strong> ${escapeHtml(record.round)}</div>
      <div><strong>คณะ:</strong> ${escapeHtml(record.faculty)}</div>
      <div><strong>สาขาวิชา:</strong> ${escapeHtml(record.major)}</div>
      <div><strong>GPAX / โรงเรียน:</strong> ${escapeHtml(record.gpax)} (${escapeHtml(record.school)})</div>
      <div><strong>เอกสารพอร์ตโฟลิโอ:</strong> ${escapeHtml(record.portfolioFileName)}</div>
      <div><strong>เวลาที่ยื่นสมัคร:</strong> ${escapeHtml(record.submittedAt)}</div>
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
        <span>สแกนผ่าน Mobile Banking เพื่อยืนยันใบสมัครให้สมบูรณ์ (จำลองระบบรับสมัคร)</span>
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

// =========================================================================
// Modals & Helpers
// =========================================================================
function initModals() {
  const pModal = document.getElementById('personnelModal');
  const rModal = document.getElementById('receiptModal');
  const aModal = document.getElementById('authModal');

  document.getElementById('closePersonnelModal').addEventListener('click', () => pModal.classList.add('hidden'));
  document.getElementById('closeReceiptModal').addEventListener('click', () => rModal.classList.add('hidden'));
  document.getElementById('closeAuthModal').addEventListener('click', () => aModal.classList.add('hidden'));

  [pModal, rModal, aModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      pModal.classList.add('hidden');
      rModal.classList.add('hidden');
      aModal.classList.add('hidden');
    }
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
