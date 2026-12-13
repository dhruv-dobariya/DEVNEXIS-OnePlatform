
import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/users/settings";

const defaultSettings = {
  emailAlerts: true,
  projectUpdates: true,
  compactView: false,
};

const UserSettings = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // GET SETTINGS
  const fetchSettings = async () => {
    try {
      const response = await axios.get(API, {
        withCredentials: true,
      });

      setSettings(response.data.settings);
    } catch (err) {
      console.log("Settings Error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Unable to load settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // TOGGLE SETTING
  const toggleSetting = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setSaved(false);
    setError("");
  };

  // SAVE SETTINGS
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setSaved(false);
      setError("");

      const response = await axios.put(API, settings, {
        withCredentials: true,
      });

      setSettings(response.data.settings);
      setSaved(true);
    } catch (err) {
      console.log("Save Error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  // RESET SETTINGS
  const handleReset = async () => {
    try {
      setSaving(true);
      setSaved(false);
      setError("");

      const response = await axios.put(API, defaultSettings, {
        withCredentials: true,
      });

      setSettings(response.data.settings);
      setSaved(true);
    } catch (err) {
      console.log("Reset Error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to reset settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Loading settings...</div>;
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-600">
          Manage your notification preferences and portal display options.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white p-6 rounded-xl border border-slate-200 space-y-5"
      >
        {saved && (
          <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
            Settings saved successfully.
          </p>
        )}

        {error && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
            {error}
          </p>
        )}

        <div className="divide-y divide-slate-200">
          <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Ticket &amp; Account Alerts
              </p>
              <p className="text-xs text-slate-500">
                Receive notifications when Admin replies or updates your tickets.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  settings.emailAlerts
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {settings.emailAlerts ? "ON" : "OFF"}
              </span>
              <input
                type="checkbox"
                checked={settings.emailAlerts}
                onChange={() => toggleSetting("emailAlerts")}
                disabled={saving}
                className="h-4 w-4 accent-blue-700"
              />
            </div>
          </label>

          <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Project Assignment &amp; Status Alerts
              </p>
              <p className="text-xs text-slate-500">
                Notify when Admin assigns a project or reviews your completed work.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  settings.projectUpdates
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {settings.projectUpdates ? "ON" : "OFF"}
              </span>
              <input
                type="checkbox"
                checked={settings.projectUpdates}
                onChange={() => toggleSetting("projectUpdates")}
                disabled={saving}
                className="h-4 w-4 accent-blue-700"
              />
            </div>
          </label>

          <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Compact Density
              </p>
              <p className="text-xs text-slate-500">
                Prefer tighter spacing across portal cards and lists.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  settings.compactView
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {settings.compactView ? "ON" : "OFF"}
              </span>
              <input
                type="checkbox"
                checked={settings.compactView}
                onChange={() => toggleSetting("compactView")}
                disabled={saving}
                className="h-4 w-4 accent-blue-700"
              />
            </div>
          </label>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg border border-slate-200 transition disabled:opacity-50"
          >
            Reset Defaults
          </button>

          <button
            type="submit"
            disabled={saving}
            className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserSettings;
