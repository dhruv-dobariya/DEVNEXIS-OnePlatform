import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    closeMenu();
    logout();
    navigate("/", { replace: true });
  };

  const portalPath =
    user?.role === "OWNER"
      ? "/owner/dashboard"
      : user?.role === "ADMIN"
      ? "/admin"
      : "/portal";
  const portalLabel =
    user?.role === "OWNER"
      ? "Owner Portal"
      : user?.role === "ADMIN"
      ? "Admin Portal"
      : "User Portal";

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-20 px-5 sm:px-8 lg:px-10 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-900 text-white rounded-xl flex items-center justify-center font-bold">
            D
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            DEVNEXIS
          </h2>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6 text-blue-800 font-bold">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/service" className="hover:text-blue-600">Service</Link>
          <Link to="/project" className="hover:text-blue-600">Project</Link>
          <Link to="/tech-stack" className="hover:text-blue-600">Tech Stack</Link>
          <Link to="/careers" className="hover:text-blue-600">Careers</Link>
          <Link to="/Contact" className="hover:text-blue-600">Contact</Link>
        </div>

        {/* Desktop Login / Portal Button */}
        {user ? (
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to={portalPath}
              className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-5 py-2.5 rounded-2xl transition"
            >
              <span className="w-7 h-7 rounded-lg bg-blue-800 flex items-center justify-center text-xs font-bold uppercase">
                {user?.name ? user.name[0] : "A"}
              </span>
              <span>{portalLabel}</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2.5 rounded-2xl transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="hidden lg:inline-block bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-2xl"
          >
            Login
          </Link>
        )}

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 rounded-xl text-gray-700"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t px-5 py-4 space-y-2">
          <div className="flex flex-col space-y-2 text-blue-800 font-bold">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/about" onClick={closeMenu}>About</Link>
            <Link to="/service" onClick={closeMenu}>Service</Link>
            <Link to="/project" onClick={closeMenu}>Project</Link>
            <Link to="/tech-stack" onClick={closeMenu}>Tech Stack</Link>
            <Link to="/careers" onClick={closeMenu}>Careers</Link>
            <Link to="/Contact" onClick={closeMenu}>Contact</Link>
          </div>
          {user ? (
            <div className="space-y-2 mt-3">
              <Link
                to={portalPath}
                onClick={closeMenu}
                className="block w-full text-center bg-blue-900 text-white font-semibold px-6 py-3 rounded-2xl"
              >
                Open {portalLabel} ({user.name})
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full text-center bg-red-50 text-red-600 font-semibold px-6 py-2.5 rounded-2xl cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={closeMenu}
              className="block w-full text-center bg-blue-900 text-white font-semibold px-6 py-3 rounded-2xl mt-3"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
