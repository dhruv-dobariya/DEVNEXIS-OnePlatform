
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

import {sendMessage,getAdminMessages,replyToMessage,getOwnerMessages,} from "../controllers/messageController.js";

const router = express.Router();

// Owner routes
router.post("/owner",authMiddleware,roleMiddleware("OWNER"),sendMessage);

router.get("/owner",authMiddleware,roleMiddleware("OWNER"),getOwnerMessages);

// Admin routes
router.get("/admin", authMiddleware, roleMiddleware("ADMIN"), getAdminMessages);

router.post("/admin/:id/reply",authMiddleware,  roleMiddleware("ADMIN"),replyToMessage);

export default router;
