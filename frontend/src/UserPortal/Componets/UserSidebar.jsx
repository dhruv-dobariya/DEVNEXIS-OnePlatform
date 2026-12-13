import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import { LogOut, X } from "lucide-react";

const allMenuItems = [
  { label: "Overview", to: "/portal", end: true },
  { label: "Assigned Projects", to: "/portal/projects", permission: "MANAGE_PROJECTS" },
  { label: "Tickets", to: "/portal/tickets", permission: "SUPPORT_TICKETS" },
  { label: "Notifications", to: "/portal/notifications", permission: "NOTIFICATIONS" },
  { label: "Profile", to: "/portal/profile", permission: "MANAGE_OWN_PROFILE" },
  { label: "Settings", to: "/portal/settings" },
];

const UserSidebar = ({ open = false, setOpen = () => {} }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [allowedModules, setAllowedModules] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/permissions/my", {
        withCredentials: true,
      })
      .then((res) => setAllowedModules(res.data?.permissions || []))
      .catch(() => setAllowedModules(null));
  }, []);

  const menuItems = allMenuItems.filter(
    (item) =>
      !item.permission ||
      allowedModules === null ||
      allowedModules.includes(item.permission)
  );

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate("/", { replace: true });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-64
          bg-slate-900 text-white
          flex flex-col justify-between p-4
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div>
          {/* Company Brand Logo & Name */}
          <div className="pb-4 mb-4 border-b border-slate-800 flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 hover:opacity-95 transition"
            >
              <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shrink-0 shadow-sm">
                D
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-white leading-none">
                  DEVNEXIS
                </h1>
                <p className="text-xs text-blue-400 font-medium mt-1">
                  User Portal
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* User Info & Logout Button at Bottom */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-lg bg-blue-800 text-white flex items-center justify-center text-xs font-bold uppercase shrink-0">
              {user?.name ? user.name[0] : "U"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate text-white">
                {user?.name || "Client"}
              </p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-red-600 text-slate-200 hover:text-white transition text-left cursor-pointer"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default UserSidebar;
