
import { getUserSettings } from "../utils/userSettingsStore.js";

const createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      startDate,
      dueDate,
      userIds,
    } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Project title is required",
      });
    }

    if (!Array.isArray(userIds) || userIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Select at least one user",
      });
    }

    const uniqueUserIds = [...new Set(userIds.map(Number))];

    if (uniqueUserIds.some((id) => !Number.isInteger(id) || id <= 0)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const users = await req.prisma.user.findMany({
      where: {
        id: { in: uniqueUserIds },
        role: "USER",
        status: "ACTIVE",
      },
      select: { id: true },
    });

    if (users.length !== uniqueUserIds.length) {
      return res.status(400).json({
        success: false,
        message: "One or more selected users are invalid or inactive",
      });
    }

    const validPriorities = ["low", "medium", "high"];
    const selectedPriority = (priority || "medium").toLowerCase();

    if (!validPriorities.includes(selectedPriority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project priority",
      });
    }

    const project = await req.prisma.project.create({
      data: {
        title: title.trim(),
        description: description?.trim() || null,
        priority: selectedPriority,
        startDate: startDate ? new Date(startDate) : null,
        dueDate: dueDate ? new Date(dueDate) : null,

        members: {
          create: uniqueUserIds.map((userId) => ({
            user: {
              connect: { id: userId },
            },
          })),
        },
      },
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
    });

    // Notify assigned users only if their Project Status Alerts setting is ON
    const usersToNotify = uniqueUserIds.filter(
      (id) => getUserSettings(id).projectUpdates
    );
    if (usersToNotify.length > 0) {
      await req.prisma.notification.createMany({
        data: usersToNotify.map((userId) => ({
          userId,
          title: "New Project Assigned",
          message: `You have been assigned to project: ${title.trim()}`,
        })),
      });
    }

    return res.status(201).json({
      success: true,
      message: "Project created and assigned successfully",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create project",
    });
  }
};

// ADMIN / OWNER: GET ALL PROJECTS
const getAllProjects = async (req, res) => {
  try {
    const projects = await req.prisma.project.findMany({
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
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get projects error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch projects",
    });
  }
};

// ADMIN / OWNER: GET ACTIVE USERS FOR ASSIGNMENT
const getAssignableUsers = async (req, res) => {
  try {
    const users = await req.prisma.user.findMany({
      where: {
        role: "USER",
        status: "ACTIVE",
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    console.error("Get assignable users error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch users",
    });
  }
};

// USER: GET ONLY MY ASSIGNED PROJECTS
const getMyProjects = async (req, res) => {
  try {
    const projects = await req.prisma.project.findMany({
      where: {
        members: {
          some: {
            userId: req.user.id,
          },
        },
      },
      include: {
        members: {
          select: {
            userId: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get my projects error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch your projects",
    });
  }
};

// USER: UPDATE PROJECT STATUS (Start Project / Mark as Completed)
const updateUserProjectStatus = async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    const { status, completionNote } = req.body;

    if (!Number.isInteger(projectId) || projectId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    if (!["in_progress", "completed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status transition",
      });
    }

    const membership = await req.prisma.projectMember.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId: req.user.id,
        },
      },
    });

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "You are not assigned to this project",
      });
    }

    const updateData = { status };
    if (status === "in_progress") {
      updateData.startDate = new Date();
    }
    if (status === "completed") {
      updateData.completionNote = completionNote?.trim() || "Work completed.";
    }

    const updatedProject = await req.prisma.project.update({
      where: { id: projectId },
      data: updateData,
    });

    return res.status(200).json({
      success: true,
      message: "Project status updated",
      project: updatedProject,
    });
  } catch (error) {
    console.error("Update user project status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update project status",
    });
  }
};

// ADMIN / OWNER: REVIEW PROJECT (Approve / Request Changes)
const reviewProject = async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    const { status, adminFeedback } = req.body;

    if (!Number.isInteger(projectId) || projectId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    if (!["approved", "in_progress"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Review status must be approved or in_progress",
      });
    }

    const updatedProject = await req.prisma.project.update({
      where: { id: projectId },
      data: {
        status,
        adminFeedback: adminFeedback?.trim() || null,
      },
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
    });

    const memberIdsToNotify = updatedProject.members
      .map((m) => m.user?.id)
      .filter((id) => id && getUserSettings(id).projectUpdates);

    if (memberIdsToNotify.length > 0) {
      await req.prisma.notification.createMany({
        data: memberIdsToNotify.map((userId) => ({
          userId,
          title:
            status === "approved"
              ? "Project Approved"
              : "Project Changes Requested",
          message:
            status === "approved"
              ? `Your project "${updatedProject.title}" was approved by Admin.`
              : `Admin requested changes on "${updatedProject.title}": ${
                  adminFeedback?.trim() || "Please review."
                }`,
        })),
      });
    }

    return res.status(200).json({
      success: true,
      message:
        status === "approved"
          ? "Project approved successfully"
          : "Changes requested from user",
      project: updatedProject,
    });
  } catch (error) {
    console.error("Review project error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to review project",
    });
  }
};

export {
  createProject,
  getAllProjects,
  getAssignableUsers,
  getMyProjects,
  updateUserProjectStatus,
  reviewProject,
};
