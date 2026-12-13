
// user get dashbode
const getUserDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const projectFilter = {
      members: {
        some: { userId },
      },
    };

    const [
      totalProjects,
      plannedProjects,
      inProgressProjects,
      completedProjects,
      recentProjects,
    ] = await Promise.all([
      req.prisma.project.count({
        where: projectFilter,
      }),

      req.prisma.project.count({
        where: {
          ...projectFilter,
          status: "panding",
        },
      }),

      req.prisma.project.count({
        where: {
          ...projectFilter,
          status: "in_progress",
        },
      }),

      req.prisma.project.count({
        where: {
          ...projectFilter,
          status: { in: ["completed", "approved"] },
        },
      }),

      req.prisma.project.findMany({
        where: projectFilter,
        include: {
          members: {
            select: { userId: true },
          },
        },
        orderBy: {
          updatedAt: "desc",
        },
        take: 5,
      }),
    ]);

    return res.status(200).json({
      success: true,
      dashboard: {
        totalProjects,
        plannedProjects,
        inProgressProjects,
        completedProjects,
        onHoldProjects: 0,
        recentProjects,
      },
    });
  } catch (error) {
    console.error("User dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load user dashboard",
    });
  }
};

// ADMIN DASHBOARD
const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      activeUsers,
      totalProjects,
      plannedProjects,
      inProgressProjects,
      completedProjects,
      recentProjects,
    ] = await Promise.all([
      req.prisma.user.count({
        where: { role: "USER" },
      }),

      req.prisma.user.count({
        where: {
          role: "USER",
          status: "ACTIVE",
        },
      }),

      req.prisma.project.count(),

      req.prisma.project.count({
        where: { status: "panding" },
      }),

      req.prisma.project.count({
        where: { status: "in_progress" },
      }),

      req.prisma.project.count({
        where: { status: { in: ["completed", "approved"] } },
      }),

      req.prisma.project.findMany({
        include: {
          members: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          },
        },
        orderBy: {
          updatedAt: "desc",
        },
        take: 5,
      }),
    ]);

    return res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        activeUsers,
        totalProjects,
        plannedProjects,
        inProgressProjects,
        completedProjects,
        recentProjects,
      },
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard",
    });
  }
};

// OWNER DASHBOARD
const getOwnerDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      totalAdmins,
      totalProjects,
      inProgressProjects,
      completedProjects,
    ] = await Promise.all([
      req.prisma.user.count({
        where: { role: "USER" },
      }),

      req.prisma.user.count({
        where: { role: "ADMIN" },
      }),

      req.prisma.project.count(),

      req.prisma.project.count({
        where: { status: "in_progress" },
      }),

      req.prisma.project.count({
        where: { status: { in: ["completed", "approved"] } },
      }),
    ]);

    return res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        totalAdmins,
        totalProjects,
        inProgressProjects,
        completedProjects,
      },
    });
  } catch (error) {
    console.error("Owner dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load owner dashboard",
    });
  }
};

export {
  getUserDashboard,
  getAdminDashboard,
  getOwnerDashboard,
};
