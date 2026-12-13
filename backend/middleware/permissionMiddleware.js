
const permissionMiddleware = (module) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Authentication required",
        });
      }

      // Owner always has full platform access.
      if (req.user.role === "OWNER") {
        return next();
      }

      if (!["ADMIN", "USER"].includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      const permission =
        await req.prisma.rolePermission.findUnique({
          where: {
            role_module: {
              role: req.user.role,
              module,
            },
          },
        });

      if (!permission?.enabled) {
        return res.status(403).json({
          success: false,
          message: "You do not have permission to access this module",
        });
      }

      next();
    } catch (error) {
      console.error("Permission middleware:", error);

      return res.status(500).json({
        success: false,
        message: "Permission verification failed",
      });
    }
  };
};

export default permissionMiddleware;
