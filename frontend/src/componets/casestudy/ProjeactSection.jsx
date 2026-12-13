import { useState } from 'react';
import { projectsData } from '../../../src/Data/ProjeactDetails';
import ProjectCard from '../../componets/casestudy/ProjeactCart';
import ProjectDetail from '../../componets/casestudy/ProjeactDetails';

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-[#F8FAFC] py-16 sm:py-20 px-6 sm:px-8 lg:px-12">
      {selectedProject ? (
        <ProjectDetail
          project={selectedProject}
          onBack={() => setSelectedProject(null)}
        />
      ) : (
        <div className="max-w-7xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[#14B8A6] font-mono text-xs font-bold uppercase tracking-widest mb-2.5">
                CASE STUDIES
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Client Case Studies
              </h1>
            </div>

            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50/80 border border-blue-200 text-xs font-mono text-[#1E3A8A] self-start md:self-auto">
              Click any card to view Challenge, Solution &amp; Result
            </div>
          </div>

          {/* 3-Column Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={handleSelectProject}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;