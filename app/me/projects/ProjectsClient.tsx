"use client";

import ProjectCard from "@/app/_components/ProjectCard";
import { projects } from "@/app/_data/projects";
import { useLang } from "@/app/_components/Providers";
import { t, tr } from "@/app/_data/i18n";

export default function ProjectsClient() {
  const { lang } = useLang();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-heading mb-2">{tr(t.projects.title, lang)}</h1>
      <p className="text-slate-500 mb-8">{tr(t.projects.subtitle, lang)}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
