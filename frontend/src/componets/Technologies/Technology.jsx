

const techCategories = [
  {
    title: 'Frontend Engineering',
    description:
      'Modern, component-driven interfaces with strict type safety and responsive layouts.',
    tools: [
      'React',
      'TypeScript',
      'Next.js',
      'Tailwind CSS',
      'HTML5 / CSS3',
      'Figma',
    ],
  },
  {
    title: 'Backend & APIs',
    description:
      'Scalable server architectures, RESTful endpoints, and authentication workflows.',
    tools: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'GraphQL',
      'JWT Auth',
      'WebSockets',
    ],
  },
  {
    title: 'Databases & Storage',
    description:
      'Reliable relational and document data modeling with indexed query performance.',
    tools: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Redis',
      'Prisma ORM',
    ],
  },
  {
    title: 'Cloud & DevOps',
    description:
      'Containerized deployments, version control, and automated testing pipelines.',
    tools: [
      'Docker',
      'AWS',
      'Git & GitHub',
      'CI/CD Actions',
      'Linux',
      'Nginx',
    ],
  },
];

const Technology = () => {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-[#14B8A6] font-mono text-xs font-bold uppercase tracking-widest mb-3">
            MODERN ARCHITECTURE
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
            Our Technology Stack
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Battle-tested frameworks, databases, and cloud infrastructure tools used across our client engagements.
          </p>
        </div>

        {/* 2x2 Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {techCategories.map((category) => (
            <div
              key={category.title}
              className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#14B8A6] p-7 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <h3 className="text-xl font-bold text-[#0F172A] mb-2.5 group-hover:text-[#1E3A8A] transition-colors">
                {category.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {category.description}
              </p>

              <hr className="border-slate-100 mb-6" />

              {/* Technology Pills */}
              <div className="flex flex-wrap gap-2.5">
                {category.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-slate-100/90 text-slate-700 border border-slate-200/60 hover:bg-teal-50 hover:text-teal-800 hover:border-teal-200 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;