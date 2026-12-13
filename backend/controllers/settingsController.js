// GET USER SETTINGS
 const getSettings = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await req.prisma.user.findUnique({
      where: { id: userId },
      select: {
        emailNotifications: true,
        projectStatusAlerts: true,
        compactDensity: true,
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
      settings: user,
    });
  } catch (error) {
    console.error("Get Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to load settings",
    });
  }
};

// UPDATE USER SETTINGS
 const updateSettings = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      emailNotifications,
      projectStatusAlerts,
      compactDensity,
    } = req.body;

    if (
      typeof emailNotifications !== "boolean" ||
      typeof projectStatusAlerts !== "boolean" ||
      typeof compactDensity !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "All settings must be true or false",
      });
    }

    const updatedUser = await req.prisma.user.update({
      where: { id: userId },
      data: {
        emailNotifications,
        projectStatusAlerts,
        compactDensity,
      },
      select: {
        emailNotifications: true,
        projectStatusAlerts: true,
        compactDensity: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Settings updated successfully",
      settings: updatedUser,
    });
  } catch (error) {
    console.error("Update Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update settings",
    });
  }
};
export{getSettings,updateSettings}