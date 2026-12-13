
// get notification
const getNotifications = async (req, res) => {
  try {
    const notifications = await req.prisma.notification.findMany({
      where: {
        userId: req.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({ notifications });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch notifications",
    });
  }
};

// read notification

 const markAsRead = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await req.prisma.notification.updateMany({
      where: {
        id,
        userId: req.user.id,
      },
      data: {
        isRead: true,
      },
    });

    if (result.count === 0) {
      return res.status(404).json({
        message: "Notification not found",
      });
    }

    res.json({ message: "Notification marked as read" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update notification",
    });
  }
};
export{getNotifications,markAsRead}