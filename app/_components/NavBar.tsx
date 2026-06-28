"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./Providers";

const navLinks = [
  { href: "/", th: "หน้าหลัก", en: "Home", vn: "Trang chủ" },
  { href: "/about", th: "เกี่ยวกับฉัน", en: "About Me", vn: "Về tôi" },
  { href: "/me/skills", th: "ทักษะ", en: "Skills", vn: "Kỹ năng" },
  { href: "/me/projects", th: "ผลงาน", en: "Projects", vn: "Dự án" },
  { href: "/me/gallery", th: "แกลเลอรี่", en: "Gallery", vn: "Thư viện" },
  { href: "/contact", th: "ติดต่อ", en: "Contact", vn: "Liên hệ" },
];

const languages = [
  { code: "th" as const, iso: "th", label: "TH" },
  { code: "en" as const, iso: "gb", label: "EN" },
  { code: "vn" as const, iso: "vn", label: "VN" },
];

function Flag({ iso, alt }: { iso: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`https://flagcdn.com/w20/${iso}.png`} width={20} height={14} alt={alt} className="rounded-sm" />;
}

export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const { lang, setLang } = useLang();
  const dropRef = useRef<HTMLDivElement>(null);

  const current = languages.find((l) => l.code === lang)!;
  const label = (link: (typeof navLinks)[0]) =>
    lang === "th" ? link.th : lang === "vn" ? link.vn : link.en;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node))
        setDropOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="bg-[#0f0f1a] text-white sticky top-0 z-50 border-b border-slate-800">
      {/* 3-column grid: logo | center links | controls */}
      <div className="grid grid-cols-3 items-center h-16 max-w-6xl mx-auto px-4">

        {/* Left: Logo */}
        <Link href="/" className="font-bold text-lg text-white font-heading justify-self-start">
          Chanathip.dev
        </Link>

        {/* Center: Nav links */}
        <ul className="hidden lg:flex items-center justify-center gap-6 text-sm">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`whitespace-nowrap transition-colors hover:text-white ${
                  pathname === link.href
                    ? "text-white font-semibold"
                    : "text-slate-400"
                }`}
              >
                {label(link)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Controls */}
        <div className="flex items-center justify-end gap-2">

          {/* Language dropdown */}
          <div ref={dropRef} className="relative">
            <button
              onClick={() => setDropOpen(!dropOpen)}
              className="flex items-center gap-1.5 text-sm bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 px-3 py-1.5 rounded-full transition-colors"
            >
              <Flag iso={current.iso} alt={current.label} />
              <span className="font-medium">{current.label}</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-60">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {dropOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-xl">
                {languages.map(({ code, iso, label: lbl }) => (
                  <button
                    key={code}
                    onClick={() => { setLang(code); setDropOpen(false); }}
                    className="flex items-center justify-between w-full px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Flag iso={iso} alt={lbl} />
                      <span>{lbl}</span>
                    </span>
                    {lang === code && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-0.5 bg-slate-300" />
            <span className="block w-5 h-0.5 bg-slate-300" />
            <span className="block w-5 h-0.5 bg-slate-300" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-4 py-3 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block py-1 text-sm hover:text-white ${
                pathname === link.href ? "text-white font-semibold" : "text-slate-400"
              }`}
            >
              {label(link)}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
