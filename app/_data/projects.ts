export type Project = {
  id: number;
  name: string;
  description: { th: string; en: string; vn: string };
  tech: string[];
  image: string;
  year: number;
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Portfolio Website",
    description: {
      th: "เว็บไซต์พอร์ตโฟลิโอส่วนตัว สร้างด้วย Next.js และ Tailwind CSS เพื่อแสดงผลงานและทักษะ",
      en: "A personal portfolio website built with Next.js and Tailwind CSS to showcase work and skills.",
      vn: "Trang web hồ sơ cá nhân được xây dựng bằng Next.js và Tailwind CSS để giới thiệu dự án và kỹ năng.",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/web22.jpg",
    year: 2024,
  },
  {
    id: 2,
    name: "E-Commerce App",
    description: {
      th: "แพลตฟอร์มร้านค้าออนไลน์ ระบบจัดการสินค้า ตะกร้า และติดตามคำสั่งซื้อแบบครบวงจร",
      en: "An online store platform with full product management, cart, and order tracking.",
      vn: "Nền tảng cửa hàng trực tuyến với quản lý sản phẩm, giỏ hàng và theo dõi đơn hàng đầy đủ.",
    },
    tech: ["React", "Node.js", "MySQL", "Express"],
    image: "/images/projects/app111.jpg",
    year: 2024,
  },
  {
    id: 3,
    name: "Task Manager",
    description: {
      th: "ระบบจัดการงานสำหรับทีม รองรับการอัปเดตแบบ real-time และ workspace หลายทีม",
      en: "A team task management system with real-time updates and multi-team workspaces.",
      vn: "Hệ thống quản lý công việc nhóm với cập nhật thời gian thực và nhiều không gian làm việc.",
    },
    tech: ["Next.js", "Supabase", "Tailwind CSS"],
    image: "/images/projects/task-manager.jpg",
    year: 2025,
  },
];
