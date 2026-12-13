
import { useState } from "react";
import { Outlet } from "react-router-dom";

import OwnerSidebar from "../Components/OwnerSidebar";
import OwnerHeader from "../Components/OwnerHeader";

const OwnerLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">

      {/* SIDEBAR */}
      <OwnerSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* MAIN CONTENT */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden lg:ml-64">

        {/* HEADER */}
        <OwnerHeader
          onMenuClick={() => setMobileOpen(true)}
        />

        {/* PAGE CONTENT */}
        <main className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default OwnerLayout;
