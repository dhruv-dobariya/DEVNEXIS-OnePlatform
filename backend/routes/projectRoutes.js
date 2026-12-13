import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

import {
  createProject,
  getAllProjects,
  getAssignableUsers,
  getMyProjects,
  updateUserProjectStatus,
  reviewProject,
} from "../controllers/projectController.js";

const router = express.Router();

// ADMIN / OWNER
router.post("/", authMiddleware, roleMiddleware("ADMIN", "OWNER"), createProject);

router.get("/", authMiddleware, roleMiddleware("ADMIN", "OWNER"), getAllProjects);

router.get(
  "/assignable-users",
  authMiddleware,
  roleMiddleware("ADMIN", "OWNER"),
  getAssignableUsers
);

router.patch(
  "/:id/review",
  authMiddleware,
  roleMiddleware("ADMIN", "OWNER"),
  reviewProject
);

// USER
router.get("/my-projects", authMiddleware, roleMiddleware("USER"), getMyProjects);

router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware("USER"),
  updateUserProjectStatus
);

export default router;
