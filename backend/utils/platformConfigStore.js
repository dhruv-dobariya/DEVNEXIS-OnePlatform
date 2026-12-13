import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CONFIG_FILE = path.join(__dirname, "..", "platformConfig.json");

export const defaultConfig = {
  platformName: "DEVNEXIS OnePlatform",
  supportEmail: "support@devnexis.co.uk",
  registrationEnabled: true,
  emailNotifications: true,
  maintenanceMode: false,
};

export const getPlatformConfig = () => {
  try {
    if (!fs.existsSync(CONFIG_FILE)) return { ...defaultConfig };
    const raw = fs.readFileSync(CONFIG_FILE, "utf-8");
    return raw ? { ...defaultConfig, ...JSON.parse(raw) } : { ...defaultConfig };
  } catch {
    return { ...defaultConfig };
  }
};

export const savePlatformConfig = (updates = {}) => {
  const current = getPlatformConfig();
  const next = {
    platformName:
      typeof updates.platformName === "string" && updates.platformName.trim()
        ? updates.platformName.trim()
        : current.platformName,
    supportEmail:
      typeof updates.supportEmail === "string" && updates.supportEmail.trim()
        ? updates.supportEmail.trim()
        : current.supportEmail,
    registrationEnabled:
      typeof updates.registrationEnabled === "boolean"
        ? updates.registrationEnabled
        : current.registrationEnabled,
    emailNotifications:
      typeof updates.emailNotifications === "boolean"
        ? updates.emailNotifications
        : current.emailNotifications,
    maintenanceMode:
      typeof updates.maintenanceMode === "boolean"
        ? updates.maintenanceMode
        : current.maintenanceMode,
  };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(next, null, 2), "utf-8");
  return next;
};
