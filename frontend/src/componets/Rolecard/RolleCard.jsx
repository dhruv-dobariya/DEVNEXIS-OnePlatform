

const RoleCard = ({ role, onApply }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 hover:border-[#14B8A6] px-6 py-5 sm:px-8 sm:py-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-[#1E3A8A]">
            {role.type}
          </span>
          <span className="text-xs font-medium text-slate-500">
            {role.department}
          </span>
        </div>

        <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
          {role.title}
        </h2>

        <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-1.5">
          <span className="text-rose-500" aria-hidden="true">
            📍
          </span>
          <span>{role.location}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={() => onApply(role)}
        className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer shrink-0"
      >
        Apply
      </button>
    </div>
  );
};

export default RoleCard;