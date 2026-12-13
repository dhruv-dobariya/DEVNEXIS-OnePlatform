
const getAdminId = async (prisma) => {
  const admin = await prisma.user.findFirst({
    where: {
      role: "ADMIN",
      status: "ACTIVE",
    },
    select: { id: true },
  });

  return admin?.id;
};

// OWNER: Send a message to Admin
const sendMessage = async (req, res) => {
  try {
    const { subject, content } = req.body;

    if (!subject?.trim() || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Subject and message are required",
      });
    }

    const adminId = await getAdminId(req.prisma);

    if (!adminId) {
      return res.status(404).json({
        success: false,
        message: "Admin account not found",
      });
    }

    const message = await req.prisma.message.create({
      data: {
        subject: subject.trim(),
        content: content.trim(),
        senderId: req.user.id,
        recipientId: adminId,
      },
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: message,
    });
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to send message",
    });
  }
};

// ADMIN: Get messages received from Owner
 const getAdminMessages = async (req, res) => {
  try {
    const messages = await req.prisma.message.findMany({
      where: {
        recipientId: req.user.id,
        replyToId: null,
      },
      include: {
        sender: {
          select: { id: true, name: true, email: true },
        },
        replies: {
          orderBy: { createdAt: "asc" },
          include: {
            sender: {
              select: { id: true, name: true, role: true },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ success: true, data: messages });
  } catch (error) {
    console.error("Get admin messages error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch messages",
    });
  }
};

// ADMIN: Reply to an Owner message
 const replyToMessage = async (req, res) => {
  try {
    const messageId = Number(req.params.id);
    const { content } = req.body;

    if (!Number.isInteger(messageId) || messageId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID",
      });
    }

    if (!content?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Reply message is required",
      });
    }

    const originalMessage = await req.prisma.message.findFirst({
      where: {
        id: messageId,
        recipientId: req.user.id,
        replyToId: null,
        sender: { role: "OWNER" },
      },
    });

    if (!originalMessage) {
      return res.status(404).json({
        success: false,
        message: "Original message not found",
      });
    }

    const reply = await req.prisma.message.create({
      data: {
        subject: `Re: ${originalMessage.subject}`,
        content: content.trim(),
        senderId: req.user.id,
        recipientId: originalMessage.senderId,
        replyToId: originalMessage.id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Reply sent successfully",
      data: reply,
    });
  } catch (error) {
    console.error("Reply message error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to send reply",
    });
  }
};

// OWNER: View messages sent to Admin and Admin replies
 const getOwnerMessages = async (req, res) => {
  try {
    const messages = await req.prisma.message.findMany({
      where: {
        senderId: req.user.id,
        replyToId: null,
      },
      include: {
        replies: {
          orderBy: { createdAt: "asc" },
          include: {
            sender: {
              select: { id: true, name: true, role: true },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ success: true, data: messages });
  } catch (error) {
    console.error("Get owner messages error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch owner messages",
    });
  }
};
export { sendMessage, getAdminMessages, replyToMessage, getOwnerMessages };