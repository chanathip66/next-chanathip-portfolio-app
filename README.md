# Portfolio Website — Chanathip

เว็บไซต์พอร์ตโฟลิโอส่วนตัว สร้างด้วย **Next.js 16 (App Router)**, **React 19**, **TypeScript** และ **Tailwind CSS v4**
รองรับ 3 ภาษา (ไทย / English / Tiếng Việt) สลับได้ทันทีและจดจำค่าที่เลือกไว้

> **สอบ MIDTERM S-69**
> ชื่อ: **Chanatip Chueycherm**
> รหัสนักศึกษา: **6852D10005**

---

## 🖼️ ภาพหน้าจอ (Screenshots)

<img width="1280" alt="screenshot-1" src="https://github.com/user-attachments/assets/92b02be1-8d2a-4d35-b2d7-e9515bb0deba" />

<img width="1280" alt="screenshot-2" src="https://github.com/user-attachments/assets/de280623-7dc6-4886-9d42-3ec6ca8d259f" />

<img width="1280" alt="screenshot-3" src="https://github.com/user-attachments/assets/176bd219-33db-4319-b38c-59ebcb0cf85c" />

<img width="1280" alt="screenshot-4" src="https://github.com/user-attachments/assets/9b1ebb9e-1811-4a58-a75d-a84056750477" />

<img width="1280" alt="screenshot-5" src="https://github.com/user-attachments/assets/98db02c5-cd5b-4ae9-bfd8-018b9a7b14eb" />

<img width="1280" alt="screenshot-6" src="https://github.com/user-attachments/assets/cb5de7c9-8b8b-4600-ab06-02bfb84b40d1" />

---

## ✨ ฟีเจอร์หลัก

- 🌏 **รองรับ 3 ภาษา** — ไทย, อังกฤษ, เวียดนาม สลับผ่านเมนู dropdown พร้อมธงประเทศ
- 💾 **จดจำภาษาที่เลือก** — เก็บค่าไว้ใน `localStorage` คงค่าเมื่อรีโหลด
- 📱 **Responsive Design** — รองรับทั้งจอมือถือ (มีเมนู hamburger) และเดสก์ท็อป
- 🎨 **UI สะอาดทันสมัย** — ใช้ Tailwind CSS v4 และฟอนต์ Geist / Playfair Display
- 🖼️ **Image Optimization** — ใช้ `next/image` สำหรับโหลดรูปอย่างมีประสิทธิภาพ
- ⚡ **App Router** — โครงสร้างแบบ Server / Client Components ของ Next.js รุ่นใหม่

---

## 📄 หน้าต่าง ๆ ในเว็บไซต์

| หน้า | เส้นทาง (Route) | รายละเอียด |
|------|------------------|------------|
| หน้าหลัก | `/` | รูปโปรไฟล์ ชื่อ ตำแหน่ง และปุ่มลิงก์ไปหน้าต่าง ๆ |
| เกี่ยวกับฉัน | `/about` | ประวัติส่วนตัว การศึกษา เป้าหมาย จุดแข็ง ความสนใจ |
| ทักษะ | `/me/skills` | ทักษะแบ่งตามหมวด: Frontend, Backend, Database, Tools |
| ผลงาน | `/me/projects` | การ์ดแสดงโปรเจกต์ พร้อมเทคโนโลยีที่ใช้และปีที่ทำ |
| แกลเลอรี่ | `/me/gallery` | ภาพขณะกำลังพัฒนาโปรแกรม |
| ติดต่อ | `/contact` | อีเมล เบอร์โทร GitHub และดาวน์โหลดเรซูเม่ |

---

## 🛠️ เทคโนโลยีที่ใช้

| หมวด | เทคโนโลยี |
|------|-----------|
| Framework | Next.js 16.2.9 (App Router) |
| UI Library | React 19.2.4 |
| ภาษา | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Fonts | Geist, Geist Mono, Playfair Display (`next/font`) |
| Linting | ESLint 9 + eslint-config-next |

---

## 📁 โครงสร้างโปรเจกต์

```
app/
├── _components/        # คอมโพเนนต์ที่ใช้ร่วมกัน
│   ├── NavBar.tsx      # แถบเมนู + ตัวเลือกภาษา
│   ├── Footer.tsx
│   ├── Providers.tsx   # Context จัดการภาษา (Lang)
│   ├── SkillCard.tsx
│   └── ProjectCard.tsx
├── _data/              # ข้อมูลและคำแปล
│   ├── i18n.ts         # พจนานุกรมแปลภาษารวมศูนย์
│   ├── skills.ts       # ข้อมูลทักษะ
│   └── projects.ts     # ข้อมูลผลงาน
├── about/              # หน้าเกี่ยวกับฉัน
├── me/
│   ├── skills/         # หน้าทักษะ
│   ├── projects/       # หน้าผลงาน
│   └── gallery/        # หน้าแกลเลอรี่
├── contact/            # หน้าติดต่อ
├── layout.tsx          # Layout หลัก
├── page.tsx            # หน้าแรก
└── globals.css         # สไตล์ส่วนกลาง

public/images/          # รูปโปรไฟล์ ผลงาน และแกลเลอรี่
```

---

## 🚀 วิธีติดตั้งและรัน

ติดตั้ง dependencies:

```bash
npm install
```

รันโหมดพัฒนา (development):

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

### คำสั่งอื่น ๆ

```bash
npm run build    # build สำหรับ production
npm run start    # รัน production server
npm run lint     # ตรวจสอบโค้ดด้วย ESLint
```

---

## 🌐 ระบบหลายภาษา (i18n)

ข้อความทั้งหมดถูกเก็บรวมศูนย์ไว้ที่ `app/_data/i18n.ts` แก้ไขหรือเพิ่มข้อความได้ที่ไฟล์เดียว

```ts
import { t, tr } from "./_data/i18n";
import { useLang } from "./_components/Providers";

const { lang } = useLang();
tr(t.home.welcome, lang); // คืนค่าตามภาษาที่เลือก (th / en / vn)
```

ภาษาที่เลือกจะถูกบันทึกไว้ใน `localStorage` ผ่าน `Providers` ดังนั้นค่าจะคงอยู่แม้รีเฟรชหน้า

---

## 📬 ติดต่อ

- **Email:** s6852d10005@sau.ac.th
- **Phone:** 065-760-4969
- **GitHub:** [github.com/chanathip66](https://github.com/chanathip66)

---

© 2026 Chanatip Chueycherm — 6852D10005
