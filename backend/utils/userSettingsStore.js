import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SETTINGS_FILE = path.join(__dirname, "..", "userSettings.json");

export const defaultSettings = {
  emailAlerts: true,
  projectUpdates: true,
  compactView: false,
};

const readAllSettings = () => {
  try {
    if (!fs.existsSync(SETTINGS_FILE)) return {};
    const raw = fs.readFileSync(SETTINGS_FILE, "utf-8");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

export const getUserSettings = (userId) => {
  const all = readAllSettings();
  const saved = all[String(userId)];
  return saved ? { ...defaultSettings, ...saved } : { ...defaultSettings };
};

export const saveUserSettings = (userId, updates = {}) => {
  const all = readAllSettings();
  const current = getUserSettings(userId);
  const next = {
    emailAlerts:
      typeof updates.emailAlerts === "boolean"
        ? updates.emailAlerts
        : current.emailAlerts,
    projectUpdates:
      typeof updates.projectUpdates === "boolean"
        ? updates.projectUpdates
        : current.projectUpdates,
    compactView:
      typeof updates.compactView === "boolean"
        ? updates.compactView
        : current.compactView,
  };
  all[String(userId)] = next;
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(all, null, 2), "utf-8");
  return next;
};
