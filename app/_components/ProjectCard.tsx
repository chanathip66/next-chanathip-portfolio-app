"use client";

import Image from "next/image";
import type { Project } from "../_data/projects";
import { useLang } from "./Providers";

export default function ProjectCard({ project }: { project: Project }) {
  const { lang } = useLang();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="relative h-48">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2 gap-2">
          <h3 className="text-lg font-semibold font-heading">{project.name}</h3>
          <span className="text-xs text-slate-500 shrink-0 mt-1">{project.year}</span>
        </div>
        <p className="text-slate-600 text-sm mb-4 leading-relaxed">{project.description[lang]}</p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded font-mono">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
