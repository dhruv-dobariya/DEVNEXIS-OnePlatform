import { useEffect, useState } from "react";
import axios from "axios";
import {
  NavLink,
  Outlet,
  useNavigate,
  Link,
} from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Ticket,
  MessageSquare,
  Settings,
  Menu,
  X,
  LogOut,
  UserCircle,
} from "lucide-react";

import { useAuth } from "../../Context/AuthContext";

const AdminPortalLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [allowedModules, setAllowedModules] = useState(null);

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/permissions/my", {
        withCredentials: true,
      })
      .then((res) => setAllowedModules(res.data?.permissions || []))
      .catch(() => setAllowedModules(null));
  }, []);

  const allNavItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
    },
    {
      name: "Manage Users",
      path: "/admin/users",
      icon: Users,
      permission: "MANAGE_USERS",
    },
    {
      name: "Manage Projects",
      path: "/admin/assign-projects",
      icon: FolderKanban,
      permission: "MANAGE_PROJECTS",
    },
    {
      name: "Manage Tickets",
      path: "/admin/tickets",
      icon: Ticket,
      permission: "SUPPORT_TICKETS",
    },
    {
      name: "Messages",
      path: "/admin/messages",
      icon: MessageSquare,
      permission: "MESSAGES",
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: Settings,
    },
  ];

  const navItems = allNavItems.filter(
    (item) =>
      !item.permission ||
      allowedModules === null ||
      allowedModules.includes(item.permission)
  );

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-64
          bg-slate-900 text-white
          flex flex-col
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >

        {/* Company Logo */}
        <div className="h-20 px-5 border-b border-slate-700 flex items-center justify-between shrink-0">

          <Link
            to="/"
            className="flex items-center gap-3 hover:opacity-95 transition"
          >
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shrink-0 shadow-sm">
              D
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">
                DEVNEXIS
              </h1>

              <p className="text-xs text-indigo-400 font-medium mt-1">
                Admin Portal
              </p>
            </div>
          </Link>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">

          <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Admin Menu
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin"}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={19} strokeWidth={2} />

                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Admin Profile / Sidebar Bottom */}
        <div className="p-4 border-t border-slate-700 shrink-0">

          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
              <UserCircle size={23} className="text-white" />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {user?.name || "Admin"}
              </p>

              <p className="text-xs text-slate-400">
                Administrator
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:ml-64">

        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">

          <div className="flex items-center gap-3">

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-800">
                Admin Dashboard
              </h2>

              <p className="hidden sm:block text-xs text-slate-500 mt-1">
                Manage your DEVNEXIS platform
              </p>
            </div>
          </div>

          {/* Header Right */}
          <div className="flex items-center gap-3">

            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-slate-800">
                {user?.name || "Admin"}
              </p>

              <p className="text-xs text-slate-500">
                Admin Account
              </p>
            </div>

            <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              {user?.name
                ? user.name.charAt(0).toUpperCase()
                : "A"}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default AdminPortalLayout;
