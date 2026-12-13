import { useEffect, useState } from "react";
import axios from "axios";
import { Settings, Save, Globe } from "lucide-react";

const API = "http://localhost:5000/api/owner/config";

const defaultSettings = {
  platformName: "DEVNEXIS OnePlatform",
  supportEmail: "support@devnexis.co.uk",
  registrationEnabled: true,
  emailNotifications: true,
  maintenanceMode: false,
};

const OwnerConfiguration = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        setLoading(true);
        const res = await axios.get(API, { withCredentials: true });
        if (res.data?.config) {
          setSettings({ ...defaultSettings, ...res.data.config });
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load configuration"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
    setError("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setMessage("");
      setError("");

      const res = await axios.put(API, settings, { withCredentials: true });
      if (res.data?.config) {
        setSettings(res.data.config);
      }
      setMessage(res.data?.message || "Configuration saved successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save configuration"
      );
    } finally {
      setSaving(false);
    }
  };

  const preferences = [
    {
      name: "registrationEnabled",
      title: "User Registration",
      description:
        "Allow new users to create accounts on the Registration page.",
    },
    {
      name: "emailNotifications",
      title: "Email Notifications",
      description: "Enable platform-wide notification alerts.",
    },
    {
      name: "maintenanceMode",
      title: "Maintenance Mode",
      description: "Enable maintenance mode flag for the platform.",
    },
  ];

  if (loading) {
    return <p className="p-4 text-slate-600">Loading configuration...</p>;
  }

  return (
    <div className="w-full space-y-4 p-3 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          Platform Configuration
        </h1>
        <p className="text-xs text-slate-500">
          Manage platform settings saved on the backend server.
        </p>
      </div>

      {error && (
        <p className="bg-red-50 text-red-600 p-3 rounded-lg text-xs font-medium">
          {error}
        </p>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <Globe className="text-blue-600" size={20} />
            <h2 className="text-sm font-bold text-slate-800">
              General Settings
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Platform Name
              </label>
              <input
                name="platformName"
                value={settings.platformName}
                onChange={handleChange}
                required
                className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Support Email
              </label>
              <input
                type="email"
                name="supportEmail"
                value={settings.supportEmail}
                onChange={handleChange}
                required
                className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <Settings className="text-blue-600" size={20} />
            <h2 className="text-sm font-bold text-slate-800">
              Platform Preferences
            </h2>
          </div>

          <div>
            {preferences.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 border-b py-3 last:border-0"
              >
                <div>
                  <h3 className="text-sm font-semibold text-slate-700">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500">{item.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      settings[item.name]
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {settings[item.name] ? "ON" : "OFF"}
                  </span>
                  <input
                    type="checkbox"
                    name={item.name}
                    checked={settings[item.name]}
                    onChange={handleChange}
                    className="h-4 w-4 accent-blue-600"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-emerald-600">{message}</p>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <Save size={16} />
            {saving ? "Saving..." : "Save Configuration"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default OwnerConfiguration;
