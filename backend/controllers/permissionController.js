const MODULES = [
  "MANAGE_USERS",
  "MANAGE_PROJECTS",
  "SUPPORT_TICKETS",
  "MESSAGES",
  "NOTIFICATIONS",
  "MANAGE_OWN_PROFILE",
];

const DEFAULT_ENABLED = {
  ADMIN: ["MANAGE_USERS", "MANAGE_PROJECTS", "SUPPORT_TICKETS", "MESSAGES"],
  USER: [
    "MANAGE_PROJECTS",
    "SUPPORT_TICKETS",
    "NOTIFICATIONS",
    "MANAGE_OWN_PROFILE",
  ],
};

const ROLES = ["ADMIN", "USER"];

const getDefaultEnabled = (role, module) =>
  DEFAULT_ENABLED[role]?.includes(module) ?? false;

// OWNER: GET all permissions
export const getPermissions = async (req, res) => {
  try {
    const permissions = await req.prisma.rolePermission.findMany({
      where: {
        role: { in: ROLES },
        module: { in: MODULES },
      },
      orderBy: [{ module: "asc" }, { role: "asc" }],
    });

    const result = ROLES.flatMap((role) =>
      MODULES.map((module) => {
        const permission = permissions.find(
          (item) => item.role === role && item.module === module
        );

        return {
          role,
          module,
          enabled: permission
            ? permission.enabled
            : getDefaultEnabled(role, module),
        };
      })
    );

    return res.status(200).json({
      success: true,
      permissions: result,
    });
  } catch (error) {
    console.error("Get permissions:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch permissions",
    });
  }
};

// USER / ADMIN / OWNER: GET permissions for the currently logged-in role
export const getMyPermissions = async (req, res) => {
  try {
    if (req.user.role === "OWNER") {
      return res.status(200).json({
        success: true,
        permissions: MODULES,
      });
    }

    const saved = await req.prisma.rolePermission.findMany({
      where: {
        role: req.user.role,
        module: { in: MODULES },
      },
    });

    const enabledModules = MODULES.filter((module) => {
      const record = saved.find((item) => item.module === module);
      return record ? record.enabled : getDefaultEnabled(req.user.role, module);
    });

    return res.status(200).json({
      success: true,
      permissions: enabledModules,
    });
  } catch (error) {
    console.error("Get my permissions:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch role permissions",
    });
  }
};

// OWNER: UPDATE one or multiple permissions
export const updatePermissions = async (req, res) => {
  try {
    const { permissions } = req.body;

    if (!Array.isArray(permissions) || permissions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Permissions array is required",
      });
    }

    const valid = permissions.every(
      (item) =>
        item &&
        ROLES.includes(item.role) &&
        MODULES.includes(item.module) &&
        typeof item.enabled === "boolean"
    );

    if (!valid) {
      return res.status(400).json({
        success: false,
        message: "Invalid role or permission data",
      });
    }

    const keys = permissions.map((item) => `${item.role}:${item.module}`);

    if (new Set(keys).size !== keys.length) {
      return res.status(400).json({
        success: false,
        message: "Duplicate permission entries found",
      });
    }

    await req.prisma.$transaction(
      permissions.map((item) =>
        req.prisma.rolePermission.upsert({
          where: {
            role_module: {
              role: item.role,
              module: item.module,
            },
          },
          update: {
            enabled: item.enabled,
          },
          create: {
            role: item.role,
            module: item.module,
            enabled: item.enabled,
          },
        })
      )
    );

    return res.status(200).json({
      success: true,
      message: "Role permissions updated successfully",
    });
  } catch (error) {
    console.error("Update permissions:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update permissions",
    });
  }
};
