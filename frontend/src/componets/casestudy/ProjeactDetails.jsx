

const ProjectDetail = ({ project, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-lg bg-white border border-slate-200 text-sm font-semibold text-[#0F172A] hover:border-[#1E3A8A] hover:text-[#1E3A8A] shadow-sm transition-all cursor-pointer"
      >
        <span>←</span>
        <span>Back to Projects</span>
      </button>

      {/* Main Case Study Container */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 lg:p-12 shadow-sm">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="px-3.5 py-1 rounded-full font-mono text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/70">
            {project.client}
          </span>
          <span className="px-3.5 py-1 rounded-full font-mono text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/70">
            Case Study
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-5">
          {project.title}
        </h1>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <hr className="border-slate-200 mb-8" />

        {/* 01 · THE CHALLENGE */}
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-rose-600 mb-2.5">
              01 · THE CHALLENGE
            </p>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {project.challenge}
            </p>
          </div>

          {/* 02 · THE SOLUTION */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#1E3A8A] mb-2.5">
              02 · THE SOLUTION
            </p>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {project.solution}
            </p>
          </div>

          {/* 03 · THE RESULT */}
          <div className="rounded-xl border border-[#14B8A6]/40 bg-teal-50/60 p-6 sm:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-teal-700 mb-2.5">
              03 · THE RESULT
            </p>
            <p className="text-[#0F172A] font-medium text-sm sm:text-base leading-relaxed">
              {project.result}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;