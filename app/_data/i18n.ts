export type Lang = "th" | "en" | "vn";

// พจนานุกรมแปลรวมศูนย์ — เพิ่ม/แก้ข้อความได้ที่นี่ที่เดียว
export const t = {
  // ---------- หน้าแรก (Home) ----------
  home: {
    role: {
      th: "นักพัฒนาซอฟต์แวร์",
      en: "Software Developer",
      vn: "Lập trình viên phần mềm",
    },
    welcome: {
      th: "ยินดีต้อนรับสู่พอร์ตโฟลิโอของผม",
      en: "Welcome to my portfolio",
      vn: "Chào mừng đến với hồ sơ của tôi",
    },
    tagline: {
      th: "พัฒนาซอฟต์แวร์ที่มีคุณภาพ ด้วยความตั้งใจในทุกรายละเอียด",
      en: "Building quality software with attention to every detail",
      vn: "Xây dựng phần mềm chất lượng, chú trọng từng chi tiết",
    },
    aboutBtn: { th: "เกี่ยวกับฉัน", en: "About Me", vn: "Về tôi" },
    projectsBtn: { th: "ผลงาน", en: "Projects", vn: "Dự án" },
    skillsBtn: { th: "ทักษะ", en: "Skills", vn: "Kỹ năng" },
    contactBtn: { th: "ติดต่อ", en: "Contact", vn: "Liên hệ" },
  },

  // ---------- เกี่ยวกับฉัน (About) ----------
  about: {
    title: { th: "เกี่ยวกับฉัน", en: "About Me", vn: "Về tôi" },
    sections: [
      {
        title: { th: "ประวัติส่วนตัว", en: "Personal Profile", vn: "Hồ sơ cá nhân" },
        content: {
          th: "ชนาธิป จุ้ยเจิม นักศึกษาสาขาเทคโนโลยีดิจิทัลและนวัตกรรม คณะศิลปศาสตร์และวิทยาศาสตร์ มหาวิทยาลัยเอเชียอาคเนย์ สนใจการพัฒนาเว็บแอปพลิเคชันและการเขียนโปรแกรม",
          en: "Chanathip Juicherm, a student in Digital Technology and Innovation, Faculty of Arts and Sciences, Southeast Asia University. Passionate about web application development and programming.",
          vn: "Chanathip Juicherm, sinh viên ngành Công nghệ số và Đổi mới, Khoa Nghệ thuật và Khoa học, Đại học Đông Nam Á. Đam mê phát triển ứng dụng web và lập trình.",
        },
      },
      {
        title: { th: "ประวัติการศึกษา", en: "Education", vn: "Học vấn" },
        content: {
          th: "ปริญญาตรี สาขาเทคโนโลยีดิจิทัลและนวัตกรรม คณะศิลปศาสตร์และวิทยาศาสตร์ มหาวิทยาลัยเอเชียอาคเนย์",
          en: "Bachelor's degree in Digital Technology and Innovation, Faculty of Arts and Sciences, Southeast Asia University.",
          vn: "Cử nhân ngành Công nghệ số và Đổi mới, Khoa Nghệ thuật và Khoa học, Đại học Đông Nam Á.",
        },
      },
      {
        title: { th: "เป้าหมายอาชีพ", en: "Career Objective", vn: "Mục tiêu nghề nghiệp" },
        content: {
          th: "มุ่งเป็น Full-stack Developer พัฒนาทักษะด้าน Web Development และนำความรู้มาสร้างผลงานที่ใช้งานได้จริง",
          en: "Aiming to become a Full-stack Developer, growing my web development skills and applying them to build real, usable products.",
          vn: "Hướng tới trở thành Full-stack Developer, phát triển kỹ năng lập trình web và áp dụng để tạo ra sản phẩm thực tế.",
        },
      },
      {
        title: { th: "จุดแข็ง", en: "Strengths", vn: "Điểm mạnh" },
        content: {
          th: "เรียนรู้เทคโนโลยีใหม่ได้เร็ว ตั้งใจและใส่ใจรายละเอียด ทำงานเป็นทีมได้ดี และแก้ปัญหาอย่างเป็นระบบ",
          en: "Quick to learn new technologies, dedicated and detail-oriented, a strong team player, and a systematic problem solver.",
          vn: "Học công nghệ mới nhanh, tận tâm và chú trọng chi tiết, làm việc nhóm tốt và giải quyết vấn đề có hệ thống.",
        },
      },
      {
        title: { th: "ความสนใจ", en: "Interests", vn: "Sở thích chuyên môn" },
        content: {
          th: "Web Development, React/Next.js, UI/UX Design, การเขียนโปรแกรมแก้โจทย์ และ Cyber Security",
          en: "Web Development, React/Next.js, UI/UX Design, competitive programming, and Cyber Security.",
          vn: "Phát triển web, React/Next.js, thiết kế UI/UX, lập trình giải thuật và An ninh mạng.",
        },
      },
      {
        title: { th: "งานอดิเรก", en: "Hobbies", vn: "Sở thích" },
        content: {
          th: "เล่นเกม ดูหนัง ฟังเพลง และลองอะไรใหม่ๆ",
          en: "Gaming, watching movies, listening to music, and trying new things.",
          vn: "Chơi game, xem phim, nghe nhạc và thử những điều mới.",
        },
      },
    ],
  },

  // ---------- ทักษะ (Skills) ----------
  skills: {
    title: { th: "ทักษะ", en: "Skills", vn: "Kỹ năng" },
    subtitle: {
      th: "เทคโนโลยีและเครื่องมือที่ใช้ในการพัฒนา",
      en: "Technologies and tools I use for development",
      vn: "Công nghệ và công cụ tôi dùng để phát triển",
    },
  },

  // ---------- ผลงาน (Projects) ----------
  projects: {
    title: { th: "ผลงาน", en: "Projects", vn: "Dự án" },
    subtitle: {
      th: "ผลงานโครงการที่ผ่านมา",
      en: "Selected past projects",
      vn: "Các dự án tiêu biểu",
    },
  },

  // ---------- แกลเลอรี่ (Gallery) ----------
  gallery: {
    title: { th: "แกลเลอรี่", en: "Gallery", vn: "Thư viện" },
    subtitle: {
      th: "ภาพขณะกำลังพัฒนาโปรแกรม",
      en: "Moments while coding",
      vn: "Khoảnh khắc khi lập trình",
    },
  },

  // ---------- ติดต่อ (Contact) ----------
  contact: {
    title: { th: "ติดต่อ", en: "Contact", vn: "Liên hệ" },
    subtitle: { th: "ติดต่อผมได้ที่", en: "Get in touch", vn: "Liên hệ với tôi" },
    phoneLabel: { th: "เบอร์โทรศัพท์", en: "Phone", vn: "Số điện thoại" },
    downloadResume: { th: "⬇ ดาวน์โหลดเรซูเม่", en: "⬇ Download Resume", vn: "⬇ Tải CV" },
  },
} as const;

// helper: ดึงข้อความตามภาษา เช่น tr(t.home.welcome, lang)
export function tr(field: { th: string; en: string; vn: string }, lang: Lang): string {
  return field[lang];
}
