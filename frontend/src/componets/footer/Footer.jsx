import { Link } from "react-router-dom";

const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Custom Software", to: "/service" },
      { label: "Web Development", to: "/service" },
      { label: "Mobile Development", to: "/service" },
      { label: "AI & ML", to: "/service" },
      { label: "AI Agents", to: "/service" },
      { label: "Cloud & DevOps", to: "/service" },
      { label: "Enterprise Solutions", to: "/service" },
      { label: "Digital Transformation", to: "/service" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Services", to: "/service" },
      { label: "Projects", to: "/project" },
      { label: "Tech Stack", to: "/tech-stack" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", to: "/about" },
      { label: "Insights", to: "/tech-stack" },
      { label: "FAQs", to: "/service" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms" },
    ],
  },
];

function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Left Brand & Ahmedabad Address Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg">
                D
              </div>
              <span className="text-xl font-bold tracking-wide text-white">
                DEVNEXIS
              </span>
            </Link>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xs">
              Building modern software, AI systems, and digital products for
              ambitious businesses.
            </p>

            <div className="space-y-2.5 text-sm text-slate-400 pt-1">
              <p className="leading-relaxed max-w-xs">
                402, Meridian Tech Park, SG Highway,
                <br />
                Ahmedabad, Gujarat 380054, India
              </p>

              <a
                href="mailto:hello@devnexis.example"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-teal-400 transition"
              >
                <svg
                  className="w-4 h-4 text-teal-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>hello@devnexis.example</span>
              </a>
            </div>
          </div>

          {/* Right 4 Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold text-white mb-4">
                  {column.title}
                </h3>
                <ul className="space-y-3 text-sm text-slate-400">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="hover:text-teal-400 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} DEVNEXIS Technologies Pvt. Ltd. All
            rights reserved.
          </p>
          <p className="font-mono text-xs text-slate-500">
            CIN: U72900GJ2024PTC000000
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;