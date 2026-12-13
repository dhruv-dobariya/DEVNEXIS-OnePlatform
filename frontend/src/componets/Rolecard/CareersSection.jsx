import { useState } from 'react';
import { careersData } from '../../Data/CareersData';
import RoleCard from '../../componets/Rolecard/RolleCard';
import ApplyModal from '../../componets/Rolecard/Applymodal';

const CareersSection = () => {
  const [activeRole, setActiveRole] = useState(null);

  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <p className="text-[#14B8A6] font-mono text-xs font-bold uppercase tracking-widest mb-2.5">
            JOIN OUR ENGINEERING TEAM
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-2.5">
            Open Roles at DEVNEXIS
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            We hire curious builders who care about clean code and user experience.
          </p>
        </div>

        {/* Roles Stack */}
        <div className="space-y-4">
          {careersData.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              onApply={(selectedRole) => setActiveRole(selectedRole)}
            />
          ))}
        </div>
      </div>

      {/* Application Modal */}
      <ApplyModal role={activeRole} onClose={() => setActiveRole(null)} />
    </section>
  );
};

export default CareersSection;