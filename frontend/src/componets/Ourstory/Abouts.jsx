import { Link } from "react-router-dom";

const coreValues = [
  {
    title: "Engineering Rigor",
    description:
      "Type-safe architectures, modular components, and automated quality checks.",
  },
  {
    title: "Transparent Delivery",
    description:
      "Clear sprint milestones, honest timelines, and collaborative product reviews.",
  },
  {
    title: "Governance & Privacy",
    description:
      "Strict client confidentiality, consent-first team publishing, and secure cloud defaults.",
  },
];

const companyDetails = [
  {
    label: "REGISTERED NAME",
    value: "DEVNEXIS Technologies Pvt. Ltd.",
    mono: false,
  },
  {
    label: "COMPANY REGISTRATION NO.",
    value: "U72900GJ2024PTC000000",
    mono: true,
  },
  {
    label: "HEADQUARTERS ADDRESS",
    value: "402, Meridian Tech Park, SG Highway, Ahmedabad, Gujarat 380054",
    mono: false,
  },
  {
    label: "OFFICIAL ENQUIRY EMAIL",
    value: "hello@devnexis.example",
    mono: true,
    accent: true,
  },
];

function About() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-10 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Story, Mission & Core Values */}
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-emerald-600 mb-3">
            ABOUT DEVNEXIS &middot; SAMPLE
          </p>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
            Our Story &amp; Engineering Mission
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-7">
            Founded with a commitment to clean software architecture and
            dependable delivery, DEVNEXIS helps organizations replace legacy
            bottlenecks with modern full-stack web, mobile, and cloud
            applications.
          </p>

          {/* Mission Callout Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 border-l-4 border-l-emerald-500 p-6 sm:p-7 shadow-sm mb-10">
            <h2 className="text-lg font-bold text-slate-900 mb-2">
              Our Mission
            </h2>
            <p className="text-slate-600 leading-relaxed">
              To deliver scalable, maintainable, and user-centric software
              products that accelerate measurable business growth.
            </p>
          </div>

          {/* Core Values */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Core Values
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {coreValues.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition"
                >
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Company Details Card */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-5">
            <h2 className="text-lg font-bold text-slate-900">
              Company Details
            </h2>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
              Sample
            </span>
          </div>

          <dl className="space-y-5 mb-7">
            {companyDetails.map((detail) => (
              <div key={detail.label}>
                <dt className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 mb-1">
                  {detail.label}
                </dt>
                <dd
                  className={`text-sm leading-relaxed ${
                    detail.mono ? "font-mono" : "font-semibold"
                  } ${
                    detail.accent ? "text-emerald-700" : "text-slate-900"
                  }`}
                >
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            to="/contact"
            className="block w-full text-center bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3.5 px-5 rounded-xl transition"
          >
            Contact Corporate Office
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default About;