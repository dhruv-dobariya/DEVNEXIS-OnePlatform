import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

import {
  createTicket,
  getTickets,
  replyTicket,
  updateTicketStatus,
} from "../controllers/ticketController.js";

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware("USER"), createTicket);

router.get("/", authMiddleware, roleMiddleware("USER", "ADMIN"), getTickets);

router.post(
  "/:id/reply",
  authMiddleware,
  roleMiddleware("USER", "ADMIN"),
  replyTicket
);

router.patch(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  updateTicketStatus
);

export default router;
