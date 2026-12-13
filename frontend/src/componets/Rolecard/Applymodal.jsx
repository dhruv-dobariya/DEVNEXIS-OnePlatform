import { useState,useEffect } from "react";


const ApplyModal = ({ role, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    portfolioUrl: '',
  });
  const [submitted, setSubmitted] = useState(false);


  useEffect(() => {
    if (!role) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [role, onClose]);

  if (!role) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-7 pt-6 pb-5 border-b border-slate-100 flex items-start justify-between gap-4">
          <div>
            <p className="text-[#14B8A6] font-mono text-[11px] font-bold uppercase tracking-widest mb-1.5">
              CAREERS APPLICATION
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] leading-snug">
              Apply: {role.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-11 h-11 rounded-full bg-teal-50 text-[#14B8A6] font-bold text-lg flex items-center justify-center mx-auto border border-teal-200">
                ✓
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-[#0F172A]">
                  Application Received
                </h4>
                <p className="text-sm text-slate-600">
                  Thanks, <span className="font-semibold text-[#0F172A]">{formData.fullName}</span>. Your application for{' '}
                  <span className="font-medium text-[#1E3A8A]">{role.title}</span> has been recorded.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="portfolioUrl"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Portfolio / GitHub URL
                </label>
                <input
                  id="portfolioUrl"
                  name="portfolioUrl"
                  type="url"
                  required
                  value={formData.portfolioUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/username"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                Submit Application
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplyModal;