
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

import {
  LayoutDashboard,
  ClipboardList,
  ShieldCheck,
  FileText,
  Settings,
  ChartNoAxesCombined,
  MessageSquare,
  LogOut,
  X,
} from "lucide-react";

const OwnerSidebar = ({ mobileOpen, onClose }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Platform Overview",
      path: "/owner/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Assign Work",
      path: "/owner/assignments",
      icon: ClipboardList,
    },
    {
      name: "Messages",
      path: "/owner/messages",
      icon: MessageSquare,
    },
    {
      name: "Permissions",
      path: "/owner/permissions",
      icon: ShieldCheck,
    },
    {
      name: "Audit Logs",
      path: "/owner/audit-logs",
      icon: FileText,
    },
    {
      name: "Configuration",
      path: "/owner/configuration",
      icon: Settings,
    },
    {
      name: "Analytics",
      path: "/owner/analytics",
      icon: ChartNoAxesCombined,
    },
  ];

  const handleLogout = () => {
    if (onClose) onClose();
    logout();
    navigate("/", { replace: true });
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shrink-0 shadow-sm">
              D
            </div>

            <div>
              <h1 className="text-lg font-bold">DEVNEXIS</h1>
              <p className="text-xs text-slate-400">Owner Portal</p>
            </div>
          </div>

          <button onClick={onClose} className="lg:hidden">
            <X size={22} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/owner/dashboard"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-slate-300 hover:bg-slate-800"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="mb-4 rounded-xl border border-blue-400/20 bg-blue-500/10 p-4">
            <ShieldCheck className="mb-2 text-blue-400" size={25} />
            <h3 className="text-sm font-semibold">Super Admin Access</h3>
            <p className="mt-1 text-xs text-slate-400">
              Platform-level access and control.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default OwnerSidebar;
