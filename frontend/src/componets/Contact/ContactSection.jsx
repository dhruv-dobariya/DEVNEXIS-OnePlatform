import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    service: "Web Application Development",
    projectBrief: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-20 px-5 sm:px-8 lg:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Card: Project Enquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-10 shadow-sm">
          <p className="text-xs font-mono font-bold tracking-widest uppercase text-teal-600 mb-2">
            START A CONVERSATION &middot; SAMPLE
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2.5">
            Send a Project Enquiry
          </h1>

          <p className="text-sm sm:text-base text-slate-500 mb-8">
            Tell us about your project scope and timeline. Our team responds
            within 1 business day.
          </p>

          {submitted ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-emerald-900">
              <h3 className="text-lg font-bold mb-1">Enquiry Received!</h3>
              <p className="text-sm text-emerald-800 mb-4">
                Thank you, <span className="font-semibold">{formData.fullName}</span>.
                Our engineering team will reach out to{" "}
                <span className="font-mono">{formData.email}</span> within 1
                business day.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: "",
                    email: "",
                    service: "Web Application Development",
                    projectBrief: "",
                  });
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold transition cursor-pointer"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-bold text-slate-800 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-900 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold text-slate-800 mb-2"
                  >
                    Work Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-900 focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Service Interest Dropdown */}
              <div>
                <label
                  htmlFor="service"
                  className="block text-xs font-bold text-slate-800 mb-2"
                >
                  Service Interest
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-800 focus:bg-white focus:border-blue-900 focus:outline-none transition"
                >
                  <option value="Web Application Development">
                    Web Application Development
                  </option>
                  <option value="Mobile App Development">
                    Mobile App Development
                  </option>
                  <option value="AI & ML / Automation">
                    AI &amp; ML / Automation
                  </option>
                  <option value="Cloud & DevOps Architecture">
                    Cloud &amp; DevOps Architecture
                  </option>
                  <option value="UI/UX Design System">
                    UI/UX Design System
                  </option>
                </select>
              </div>

              {/* Project Brief Textarea */}
              <div>
                <label
                  htmlFor="projectBrief"
                  className="block text-xs font-bold text-slate-800 mb-2"
                >
                  Project Brief
                </label>
                <textarea
                  id="projectBrief"
                  name="projectBrief"
                  rows={4}
                  required
                  value={formData.projectBrief}
                  onChange={handleChange}
                  placeholder="Describe your software goals, target launch timeline, or key features..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-900 focus:outline-none transition"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold transition cursor-pointer"
              >
                Submit Enquiry
              </button>
            </form>
          )}
        </div>

        {/* Right Card: DEVNEXIS Headquarters */}
        <aside className="lg:col-span-5 bg-[#0B1120] text-white rounded-2xl p-7 sm:p-9 shadow-lg">
          <span className="inline-block px-3.5 py-1 rounded-full bg-teal-950/90 border border-teal-800/60 text-teal-400 font-mono text-xs font-medium mb-5">
            Corporate Office &middot; Sample
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-7">
            DEVNEXIS Headquarters
          </h2>

          <dl className="space-y-6">
            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 mb-1.5">
                OFFICE ADDRESS
              </dt>
              <dd className="text-sm sm:text-base font-medium text-slate-100 leading-relaxed">
                402, Meridian Tech Park, SG Highway, Ahmedabad,
                <br />
                Gujarat 380054
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 mb-1.5">
                ENQUIRY EMAIL
              </dt>
              <dd>
                <a
                  href="mailto:hello@devnexis.example"
                  className="font-mono text-sm text-teal-400 hover:underline"
                >
                  hello@devnexis.example
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 mb-1.5">
                COMPANY REGISTRATION
              </dt>
              <dd className="font-mono text-sm text-slate-100">
                U72900GJ2024PTC000000
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 mb-1.5">
                WORKING HOURS
              </dt>
              <dd className="text-sm font-medium text-slate-100">
                Mon &ndash; Fri &middot; 10:00 AM &ndash; 7:00 PM IST
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
};

export default ContactSection;