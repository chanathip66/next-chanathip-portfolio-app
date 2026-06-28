export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  { category: "Frontend", skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"] },
  { category: "Backend", skills: ["Node.js", "Express", "PHP"] },
  { category: "Database", skills: ["MySQL", "PostgreSQL", "Supabase"] },
  { category: "Tools", skills: ["Git", "GitHub", "VS Code", "Docker"] },
];
