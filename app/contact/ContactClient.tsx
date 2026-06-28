"use client";

import { useLang } from "../_components/Providers";
import { t, tr } from "../_data/i18n";

export default function ContactClient() {
  const { lang } = useLang();

  const contacts = [
    { label: "Email", value: "s6852d10005@sau.ac.th", href: "mailto:s6852d10005@sau.ac.th" },
    { label: tr(t.contact.phoneLabel, lang), value: "065-760-4969", href: "tel:0657604969" },
    { label: "GitHub", value: "github.com/chanathip66", href: "https://github.com/chanathip66/next-second-app" },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-heading mb-2 text-gray-900">{tr(t.contact.title, lang)}</h1>
      <p className="text-gray-500 mb-8">{tr(t.contact.subtitle, lang)}</p>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100">
        {contacts.map(({ label, value, href }) => (
          <div key={value} className="flex items-center justify-between px-6 py-4">
            <span className="text-gray-500 text-sm font-medium">{label}</span>
            <a href={href} target="_blank" rel="noopener noreferrer"
              className="text-gray-800 hover:underline font-mono text-sm">
              {value}
            </a>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <a href="/resume.pdf" download
          className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg hover:opacity-80 transition-opacity font-semibold">
          {tr(t.contact.downloadResume, lang)}
        </a>
      </div>
    </div>
  );
}
