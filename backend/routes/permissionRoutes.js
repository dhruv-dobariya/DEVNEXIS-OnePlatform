import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

import {
  getPermissions,
  getMyPermissions,
  updatePermissions,
} from "../controllers/permissionController.js";

const router = express.Router();

// Logged-in USER / ADMIN / OWNER can fetch their own allowed modules
router.get("/my", authMiddleware, getMyPermissions);

// Only authenticated OWNER can view all permissions
router.get("/", authMiddleware, roleMiddleware("OWNER"), getPermissions);

// Only authenticated OWNER can update permissions
router.put("/", authMiddleware, roleMiddleware("OWNER"), updatePermissions);

export default router;
