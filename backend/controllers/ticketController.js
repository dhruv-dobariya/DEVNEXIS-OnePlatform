import { getUserSettings } from "../utils/userSettingsStore.js";

const VALID_PRIORITIES = ["low", "medium", "high"];
const VALID_STATUSES = [
  "open",
  "in_progress",
  "waiting_for_user",
  "resolved",
  "close",
];

// USER: CREATE TICKET
const createTicket = async (req, res) => {
  try {
    const { subject, description, priority } = req.body;

    if (!subject?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: "Subject and description are required",
      });
    }

    const normalizedPriority = (priority || "medium").toLowerCase();
    const safePriority = VALID_PRIORITIES.includes(normalizedPriority)
      ? normalizedPriority
      : "medium";

    const ticket = await req.prisma.ticket.create({
      data: {
        subject: subject.trim(),
        description: description.trim(),
        priority: safePriority,
        status: "open",
        userId: req.user.id,
      },
    });

    const admins = await req.prisma.user.findMany({
      where: {
        role: "ADMIN",
        status: "ACTIVE",
      },
      select: { id: true },
    });

    if (admins.length > 0) {
      await req.prisma.notification.createMany({
        data: admins.map((admin) => ({
          userId: admin.id,
          title: "New Support Ticket",
          message: `New ticket created: ${subject.trim()}`,
        })),
      });
    }

    res.status(201).json({
      message: "Ticket created successfully",
      ticket,
    });
  } catch (error) {
    console.error("Create ticket error:", error);
    res.status(500).json({ message: "Failed to create ticket" });
  }
};

// USER / ADMIN: GET TICKETS
const getTickets = async (req, res) => {
  try {
    const isAdmin = req.user.role === "ADMIN";

    const tickets = await req.prisma.ticket.findMany({
      where: isAdmin ? {} : { userId: req.user.id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        messages: {
          include: {
            sender: {
              select: {
                id: true,
                name: true,
                role: true,
              },
            },
          },
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    res.json({ tickets });
  } catch (error) {
    console.error("Get tickets error:", error);
    res.status(500).json({ message: "Failed to fetch tickets" });
  }
};

// USER / ADMIN: REPLY TO TICKET
const replyTicket = async (req, res) => {
  try {
    const ticketId = Number(req.params.id);
    const { message } = req.body;

    if (!Number.isInteger(ticketId) || !message?.trim()) {
      return res.status(400).json({
        message: "Valid ticket ID and message are required",
      });
    }

    const ticket = await req.prisma.ticket.findUnique({
      where: { id: ticketId },
    });

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    const isAdmin = req.user.role === "ADMIN";

    if (!isAdmin && ticket.userId !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (ticket.status === "close") {
      return res.status(400).json({
        message: "This ticket is closed",
      });
    }

    const result = await req.prisma.$transaction(async (tx) => {
      const newMessage = await tx.ticketMessage.create({
        data: {
          ticketId,
          senderId: req.user.id,
          message: message.trim(),
        },
      });

      const updatedTicket = await tx.ticket.update({
        where: { id: ticketId },
        data: {
          status: isAdmin ? "waiting_for_user" : "in_progress",
        },
      });

      if (isAdmin) {
        if (getUserSettings(ticket.userId).emailAlerts) {
          await tx.notification.create({
            data: {
              userId: ticket.userId,
              title: "Ticket Reply",
              message: `Admin replied to your ticket: ${ticket.subject}`,
            },
          });
        }
      } else {
        const admins = await tx.user.findMany({
          where: { role: "ADMIN", status: "ACTIVE" },
          select: { id: true },
        });

        if (admins.length > 0) {
          await tx.notification.createMany({
            data: admins.map((admin) => ({
              userId: admin.id,
              title: "Ticket Reply",
              message: `User replied to ticket: ${ticket.subject}`,
            })),
          });
        }
      }

      return { newMessage, updatedTicket };
    });

    res.json({
      message: "Reply sent successfully",
      ...result,
    });
  } catch (error) {
    console.error("Reply ticket error:", error);
    res.status(500).json({ message: "Failed to send reply" });
  }
};

// ADMIN: UPDATE TICKET PRIORITY / STATUS
const updateTicketStatus = async (req, res) => {
  try {
    const ticketId = Number(req.params.id);
    const { priority, status } = req.body;

    if (!Number.isInteger(ticketId) || ticketId <= 0) {
      return res.status(400).json({ message: "Invalid ticket ID" });
    }

    const data = {};
    if (priority) {
      const normalizedPriority = priority.toLowerCase();
      if (!VALID_PRIORITIES.includes(normalizedPriority)) {
        return res.status(400).json({ message: "Invalid priority" });
      }
      data.priority = normalizedPriority;
    }

    if (status) {
      const normalizedStatus = status.toLowerCase();
      if (!VALID_STATUSES.includes(normalizedStatus)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      data.status = normalizedStatus;
    }

    const updatedTicket = await req.prisma.ticket.update({
      where: { id: ticketId },
      data,
    });

    if (status && getUserSettings(updatedTicket.userId).emailAlerts) {
      await req.prisma.notification.create({
        data: {
          userId: updatedTicket.userId,
          title: "Ticket Status Updated",
          message: `Your ticket "${updatedTicket.subject}" status is now ${updatedTicket.status.replace(/_/g, " ")}.`,
        },
      });
    }

    res.json({
      message: "Ticket updated successfully",
      ticket: updatedTicket,
    });
  } catch (error) {
    console.error("Update ticket error:", error);
    res.status(500).json({ message: "Failed to update ticket" });
  }
};

export { createTicket, getTickets, replyTicket, updateTicketStatus };
