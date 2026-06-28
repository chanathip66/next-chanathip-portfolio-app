"use client";

import { useLang } from "../_components/Providers";
import { t, tr } from "../_data/i18n";

export default function AboutClient() {
  const { lang } = useLang();

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-heading mb-8 text-gray-900">{tr(t.about.title, lang)}</h1>
      <div className="grid gap-6">
        {t.about.sections.map((section) => (
          <div key={section.title.en} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-700 mb-2">{tr(section.title, lang)}</h2>
            <p className="text-gray-500">{tr(section.content, lang)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
