

const services = () => {
  const services = [
    {
      tag: 'Web',
      title: 'Web Application Development',
      description:
        'High-performance React, TypeScript, and Node.js web platforms engineered for speed, SEO, and scalability.',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      features: [
        'Single-page applications & enterprise dashboards',
        'RESTful & GraphQL API integrations',
        'Responsive, accessible UI architecture',
      ],
    },
    {
      tag: 'Mobile',
      title: 'Mobile App Development',
      description:
        'Cross-platform iOS and Android applications delivering smooth native experiences from a unified codebase.',
      image:
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
      features: [
        'React Native & Flutter cross-platform builds',
        'Offline-first local data synchronization',
        'App Store & Google Play release pipelines',
      ],
    },
    {
      tag: 'Cloud',
      title: 'Cloud & DevOps Engineering',
      description:
        'Automated CI/CD pipelines, containerized microservices, and resilient cloud infrastructure on AWS & Docker.',
      image:
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
      features: [
        'Docker containerization & zero-downtime deploys',
        'PostgreSQL & MongoDB database optimization',
        'Automated monitoring, backups & security hardening',
      ],
    },
    {
      tag: 'UI/UX',
      title: 'UI/UX Product Design',
      description:
        'Design systems, interactive Figma wireframes, and user-tested workflows that elevate product adoption.',
      image:
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
      features: [
        'Reusable Figma component & token libraries',
        'Interactive prototypes for stakeholder sign-off',
        'WCAG-compliant contrast & mobile-first layouts',
      ],
    },
  ];

  return (
    <section className="bg-[#F8FAFC] py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-[#14B8A6] font-mono text-xs font-bold uppercase tracking-widest mb-3">
            WHAT WE DO
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
            Software Engineering Services
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            End-to-end product architecture, full-stack development, and cloud operations tailored to your roadmap.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-[#14B8A6] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
            >
              {/* Card Image Header */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#1E3A8A] shadow-sm backdrop-blur-sm">
                  {service.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:text-[#1E3A8A] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Divider */}
                <hr className="border-slate-100 mb-6 mt-auto" />

                {/* Feature Checklist */}
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-slate-700"
                    >
                      <svg
                        className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default services;