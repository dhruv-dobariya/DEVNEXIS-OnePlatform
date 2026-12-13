import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
  getPlatformConfig,
  savePlatformConfig,
} from "../utils/platformConfigStore.js";

const router = express.Router();

// OWNER: Live Platform Analytics from PostgreSQL
router.get(
  "/analytics",
  authMiddleware,
  roleMiddleware("OWNER"),
  async (req, res) => {
    try {
      const [
        totalUsers,
        activeUsers,
        totalAdmins,
        totalProjects,
        pendingProjects,
        inProgressProjects,
        completedProjects,
        totalTickets,
        openTickets,
        resolvedTickets,
        totalMessages,
      ] = await Promise.all([
        req.prisma.user.count({ where: { role: "USER" } }),
        req.prisma.user.count({ where: { role: "USER", status: "ACTIVE" } }),
        req.prisma.user.count({ where: { role: "ADMIN" } }),
        req.prisma.project.count(),
        req.prisma.project.count({ where: { status: "panding" } }),
        req.prisma.project.count({ where: { status: "in_progress" } }),
        req.prisma.project.count({
          where: { status: { in: ["completed", "approved"] } },
        }),
        req.prisma.ticket.count(),
        req.prisma.ticket.count({
          where: { status: { in: ["open", "in_progress", "waiting_for_user"] } },
        }),
        req.prisma.ticket.count({
          where: { status: { in: ["resolved", "close"] } },
        }),
        req.prisma.message.count({ where: { replyToId: null } }),
      ]);

      const activeUserRate =
        totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0;
      const projectCompletionRate =
        totalProjects > 0
          ? Math.round((completedProjects / totalProjects) * 100)
          : 0;
      const ticketResolutionRate =
        totalTickets > 0
          ? Math.round((resolvedTickets / totalTickets) * 100)
          : 0;

      return res.status(200).json({
        success: true,
        analytics: {
          totalUsers,
          activeUsers,
          totalAdmins,
          totalProjects,
          pendingProjects,
          inProgressProjects,
          completedProjects,
          totalTickets,
          openTickets,
          resolvedTickets,
          totalMessages,
          activeUserRate,
          projectCompletionRate,
          ticketResolutionRate,
        },
      });
    } catch (error) {
      console.error("Owner analytics error:", error);
      return res.status(500).json({
        success: false,
        message: "Unable to load analytics",
      });
    }
  }
);

// OWNER: Live Audit Logs built from actual PostgreSQL records
router.get(
  "/audit-logs",
  authMiddleware,
  roleMiddleware("OWNER"),
  async (req, res) => {
    try {
      const [users, projects, tickets, messages, permissions] =
        await Promise.all([
          req.prisma.user.findMany({
            select: {
              id: true,
              name: true,
              role: true,
              status: true,
              createdAt: true,
            },
            orderBy: { createdAt: "desc" },
            take: 15,
          }),
          req.prisma.project.findMany({
            select: {
              id: true,
              title: true,
              status: true,
              updatedAt: true,
            },
            orderBy: { updatedAt: "desc" },
            take: 15,
          }),
          req.prisma.ticket.findMany({
            select: {
              id: true,
              subject: true,
              status: true,
              updatedAt: true,
              user: { select: { name: true } },
            },
            orderBy: { updatedAt: "desc" },
            take: 15,
          }),
          req.prisma.message.findMany({
            select: {
              id: true,
              subject: true,
              createdAt: true,
              sender: { select: { name: true, role: true } },
            },
            orderBy: { createdAt: "desc" },
            take: 10,
          }),
          req.prisma.rolePermission.findMany({
            orderBy: { updatedAt: "desc" },
            take: 10,
          }),
        ]);

      const logs = [
        ...users.map((u) => ({
          id: `user-${u.id}`,
          user: u.name,
          action: `Account ${u.role} (${u.status})`,
          module: "Users",
          timestamp: u.createdAt,
          status: u.status === "ACTIVE" ? "Success" : "Inactive",
        })),
        ...projects.map((p) => ({
          id: `project-${p.id}`,
          user: "Admin / User",
          action: `Project "${p.title}" (${p.status === "panding" ? "Pending" : p.status.replace(/_/g, " ")})`,
          module: "Projects",
          timestamp: p.updatedAt,
          status: "Success",
        })),
        ...tickets.map((t) => ({
          id: `ticket-${t.id}`,
          user: t.user?.name || "User",
          action: `Ticket "${t.subject}" (${t.status.replace(/_/g, " ")})`,
          module: "Support Tickets",
          timestamp: t.updatedAt,
          status: "Success",
        })),
        ...messages.map((m) => ({
          id: `msg-${m.id}`,
          user: m.sender?.name || "User",
          action: `Sent message: "${m.subject}"`,
          module: "Messages",
          timestamp: m.createdAt,
          status: "Success",
        })),
        ...permissions.map((perm) => ({
          id: `perm-${perm.id}`,
          user: "Owner",
          action: `${perm.enabled ? "Enabled" : "Disabled"} ${perm.module} for ${perm.role}`,
          module: "Permissions",
          timestamp: perm.updatedAt,
          status: "Success",
        })),
      ]
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 40)
        .map((item) => ({
          ...item,
          date: new Date(item.timestamp).toLocaleString(),
        }));

      return res.status(200).json({
        success: true,
        logs,
      });
    } catch (error) {
      console.error("Owner audit logs error:", error);
      return res.status(500).json({
        success: false,
        message: "Unable to load audit logs",
      });
    }
  }
);

// OWNER: Get Platform Configuration
router.get(
  "/config",
  authMiddleware,
  roleMiddleware("OWNER"),
  (req, res) => {
    return res.status(200).json({
      success: true,
      config: getPlatformConfig(),
    });
  }
);

// OWNER: Update Platform Configuration
router.put(
  "/config",
  authMiddleware,
  roleMiddleware("OWNER"),
  (req, res) => {
    const config = savePlatformConfig(req.body || {});
    return res.status(200).json({
      success: true,
      message: "Configuration saved successfully!",
      config,
    });
  }
);

export default router;
