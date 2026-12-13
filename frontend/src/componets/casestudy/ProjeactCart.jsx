

const ProjectCard = ({ project, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(project)}
      className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-[#14B8A6] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
    >
      {/* Top Dark Navy Gradient Banner */}
      <div className="bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#0F172A] p-6 sm:p-7 flex flex-col justify-between min-h-[165px]">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white backdrop-blur-sm">
            {project.category}
          </span>
        </div>
        <p className="font-mono text-xs text-[#2DD4BF] tracking-wide mt-8">
          {project.client}
        </p>
      </div>

      {/* Bottom White Content Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-[#0F172A] leading-snug mb-3 group-hover:text-[#1E3A8A] transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {project.summary}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Inspect Action Link */}
        <div className="pt-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] group-hover:text-[#14B8A6] transition-colors">
            Inspect Full Case Study
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;