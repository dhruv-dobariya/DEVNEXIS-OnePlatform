
import { useEffect, useState } from "react";
import axios from "axios";
import { Save, ShieldCheck, Loader2 } from "lucide-react";

const API_URL = "http://localhost:5000/api/permissions";

const modules = [
  { key: "MANAGE_USERS", label: "Manage Users (Admin)" },
  { key: "MANAGE_PROJECTS", label: "Projects (Admin & User)" },
  { key: "SUPPORT_TICKETS", label: "Support Tickets (Admin & User)" },
  { key: "MESSAGES", label: "Owner Messages (Admin)" },
  { key: "NOTIFICATIONS", label: "Notifications (User)" },
  { key: "MANAGE_OWN_PROFILE", label: "Profile & Settings (User)" },
];

const OwnerPermissions = () => {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchPermissions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL, {
        withCredentials: true,
      });

      setPermissions(response.data.permissions);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load permissions"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  const handleToggle = (role, module) => {
    setPermissions((previous) =>
      previous.map((item) =>
        item.role === role && item.module === module
          ? { ...item, enabled: !item.enabled }
          : item
      )
    );

    setSuccess("");
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await axios.put(
        API_URL,
        { permissions },
        { withCredentials: true }
      );

      setSuccess("Permissions updated successfully!");
      await fetchPermissions();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save permissions"
      );
    } finally {
      setSaving(false);
    }
  };

  const isEnabled = (role, module) =>
    permissions.find(
      (item) =>
        item.role === role && item.module === module
    )?.enabled ?? false;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <Loader2 className="animate-spin" size={30} />
        <span className="ml-2">Loading permissions...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={26} />
          <h1 className="text-2xl font-bold">
            Roles & Permissions
          </h1>
        </div>

        <p className="text-gray-500 mt-2">
          Manage Admin and User role permissions.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-5">
        <h2 className="text-lg font-semibold">
          Owner Super Admin
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage platform-level role permissions.
          Owner always has full platform access.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 text-green-700 p-3 rounded-lg">
          {success}
        </div>
      )}

      <div className="bg-white border rounded-xl overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="font-semibold text-lg">
            Permission Management
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4">Module</th>
                <th className="p-4 text-center">Admin</th>
                <th className="p-4 text-center">User</th>
              </tr>
            </thead>

            <tbody>
              {modules.map((module) => (
                <tr key={module.key} className="border-t">
                  <td className="p-4 font-medium">
                    {module.label}
                  </td>

                  {["ADMIN", "USER"].map((role) => (
                    <td
                      key={role}
                      className="p-4 text-center"
                    >
                      <label className="inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isEnabled(
                            role,
                            module.key
                          )}
                          onChange={() =>
                            handleToggle(role, module.key)
                          }
                          className="sr-only peer"
                        />

                        <span className="relative w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                      </label>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-5 border-t flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-60"
          >
            {saving ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}

            {saving ? "Saving..." : "Update Role Permissions"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OwnerPermissions;
