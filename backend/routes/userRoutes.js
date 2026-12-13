import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
  getUserSettings,
  saveUserSettings,
} from "../utils/userSettingsStore.js";

const router = express.Router();

// Get logged-in user's profile
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await req.prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        phone: true,
        address: true,
        jobTitle: true,
        bio: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Get profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch profile",
    });
  }
});

// Update logged-in user's own profile
router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const { name, phone, address, jobTitle, bio } = req.body;

    const updatedUser = await req.prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(name?.trim() ? { name: name.trim() } : {}),
        phone: phone ?? null,
        address: address ?? null,
        jobTitle: jobTitle ?? null,
        bio: bio ?? null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        phone: true,
        address: true,
        jobTitle: true,
        bio: true,
        createdAt: true,
      },
    });

    return res.status(200).json({
      success: true,
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update profile",
    });
  }
});

// Get logged-in user's settings
router.get("/settings", authMiddleware, (req, res) => {
  const saved = getUserSettings(req.user.id);
  return res.status(200).json({
    success: true,
    settings: saved,
  });
});

// Save logged-in user's settings
router.put("/settings", authMiddleware, (req, res) => {
  const updatedSettings = saveUserSettings(req.user.id, req.body || {});

  return res.status(200).json({
    success: true,
    settings: updatedSettings,
  });
});

// ADMIN / OWNER: Get all registered users
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "OWNER"),
  async (req, res) => {
    try {
      const users = await req.prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          status: true,
          createdAt: true,
        },
        orderBy: {
          id: "asc",
        },
      });

      return res.status(200).json({
        success: true,
        users,
      });
    } catch (error) {
      console.error("Get all users error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch users",
      });
    }
  }
);

// ADMIN / OWNER: Update user name, email, or status
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "OWNER"),
  async (req, res) => {
    try {
      const userId = Number(req.params.id);
      if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      const { name, email, status } = req.body;
      const updateData = {};

      if (name?.trim()) updateData.name = name.trim();
      if (email?.trim()) updateData.email = email.trim().toLowerCase();
      if (status && ["ACTIVE", "INACTIVE", "PENDING"].includes(status)) {
        updateData.status = status;
      }

      const updatedUser = await req.prisma.user.update({
        where: { id: userId },
        data: updateData,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          status: true,
          createdAt: true,
        },
      });

      return res.status(200).json({
        success: true,
        user: updatedUser,
      });
    } catch (error) {
      console.error("Update user error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to update user",
      });
    }
  }
);

// ADMIN / OWNER: Delete a user
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "OWNER"),
  async (req, res) => {
    try {
      const userId = Number(req.params.id);
      if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      await req.prisma.user.delete({
        where: { id: userId },
      });

      return res.status(200).json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (error) {
      console.error("Delete user error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to delete user",
      });
    }
  }
);

export default router;
