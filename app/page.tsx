"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "./_components/Providers";
import { t, tr } from "./_data/i18n";

export default function HomePage() {
  const { lang } = useLang();

  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-2xl">
        <div className="w-36 h-36 rounded-full overflow-hidden bg-slate-200 mx-auto mb-6 ring-4 ring-slate-100">
          <Image
            src="/images/profile/profile.jpg"
            alt="Chanathip"
            width={144}
            height={144}
            className="w-full h-full object-cover"
            priority
          />
        </div>

        <h1 className="text-4xl font-bold mb-2 text-gray-900">Chanathip</h1>
        <p className="text-xl font-medium mb-3 text-gray-600">{tr(t.home.role, lang)}</p>
        <p className="mb-8 leading-relaxed text-gray-500">
          {tr(t.home.welcome, lang)}<br />
          {tr(t.home.tagline, lang)}
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/about" className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:opacity-80 transition-opacity font-medium">
            {tr(t.home.aboutBtn, lang)}
          </Link>
          <Link href="/me/projects" className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors">
            {tr(t.home.projectsBtn, lang)}
          </Link>
          <Link href="/me/skills" className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors">
            {tr(t.home.skillsBtn, lang)}
          </Link>
          <Link href="/contact" className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors">
            {tr(t.home.contactBtn, lang)}
          </Link>
        </div>
      </div>
    </section>
  );
}
