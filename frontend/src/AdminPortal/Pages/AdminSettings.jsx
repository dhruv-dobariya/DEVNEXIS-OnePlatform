import { UserCircle, ShieldCheck, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

const AdminSettings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Admin Settings
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Manage your admin account
        </p>
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6 max-w-2xl">
        <div className="flex items-center gap-4 mb-7">
          <UserCircle size={55} className="text-blue-600" />

          <div>
            <h2 className="font-semibold text-lg">
              DEVNEXIS Admin
            </h2>
            <p className="text-sm text-gray-500">
              Administrator
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-sm text-gray-600">
              Admin Name
            </label>
            <input
              value={user?.name || "Admin"}
              readOnly
              className="w-full mt-2 border rounded-lg p-3 bg-gray-50"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Email Address
            </label>
            <input
              value={user?.email || "admin@devnexis.co.uk"}
              readOnly
              className="w-full mt-2 border rounded-lg p-3 bg-gray-50"
            />
          </div>

          <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
            <ShieldCheck className="text-blue-600" />

            <div>
              <p className="text-sm font-semibold">
                Administrator Account
              </p>
              <p className="text-xs text-gray-500">
                Admin access to platform management
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-lg p-3 transition cursor-pointer"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
