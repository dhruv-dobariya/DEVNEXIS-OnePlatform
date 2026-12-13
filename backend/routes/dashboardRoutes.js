
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

import {getUserDashboard,getAdminDashboard,getOwnerDashboard,} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/user",authMiddleware,roleMiddleware("USER"),getUserDashboard);

router.get("/admin",authMiddleware,roleMiddleware("ADMIN"),getAdminDashboard);

router.get("/owner",authMiddleware, roleMiddleware("OWNER"),getOwnerDashboard);

export default router;
