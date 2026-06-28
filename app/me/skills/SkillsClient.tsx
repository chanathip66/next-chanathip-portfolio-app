"use client";

import SkillCard from "@/app/_components/SkillCard";
import { skillGroups } from "@/app/_data/skills";
import { useLang } from "@/app/_components/Providers";
import { t, tr } from "@/app/_data/i18n";

export default function SkillsClient() {
  const { lang } = useLang();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-heading mb-2">{tr(t.skills.title, lang)}</h1>
      <p className="text-slate-500 mb-8">{tr(t.skills.subtitle, lang)}</p>

      <div className="grid sm:grid-cols-2 gap-6">
        {skillGroups.map((group) => (
          <SkillCard key={group.category} category={group.category} skills={group.skills} />
        ))}
      </div>
    </div>
  );
}
