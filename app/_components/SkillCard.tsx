type SkillCardProps = {
  category: string;
  skills: string[];
};

export default function SkillCard({ category, skills }: SkillCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4 font-heading">{category}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-slate-100 text-slate-700 text-sm px-3 py-1 rounded-full font-mono"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
