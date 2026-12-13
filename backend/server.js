
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import permissionRoutes from "./routes/permissionRoutes.js";
import ownerRoutes from "./routes/ownerRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

const prisma = new PrismaClient();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Make Prisma available in controllers and middleware
app.use((req, res, next) => {
  req.prisma = prisma;
  next();
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users/settings", settingsRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/permissions", permissionRoutes);
app.use("/api/owner", ownerRoutes);

app.get("/", (req, res) => {
  res.send("DEVNEXIS API is running");
});

// Default Admin and Owner accounts
const seedDefaultAccounts = async () => {
  const defaultAccounts = [
    {
      name: "DEVNEXIS Admin",
      email: "admin123@gmail.com",
      password: await bcrypt.hash("admin123", 10),
      role: "ADMIN",
      status: "ACTIVE",
    },
    {
      name: "DEVNEXIS Owner",
      email: "owner123@gmail.com",
      password: await bcrypt.hash("owner123", 10),
      role: "OWNER",
      status: "ACTIVE",
    },
  ];

  for (const account of defaultAccounts) {
    await prisma.user.upsert({
      where: { email: account.email },
      update: {},
      create: account,
    });
  }

  console.log("Default Admin & Owner accounts ready");
};

// Default Permissions
const seedDefaultPermissions = async () => {
  const modules = [
    "MANAGE_USERS",
    "MANAGE_PROJECTS",
    "CONTENT_MANAGEMENT",
    "SUPPORT_TICKETS",
    "VIEW_REPORTS",
    "MANAGE_OWN_PROFILE",
    "PLATFORM_CONFIGURATION",
    "VIEW_AUDIT_LOGS",
  ];

  const defaults = {
    ADMIN: {
      MANAGE_USERS: true,
      MANAGE_PROJECTS: true,
      CONTENT_MANAGEMENT: true,
      SUPPORT_TICKETS: true,
      VIEW_REPORTS: true,
      MANAGE_OWN_PROFILE: true,
      PLATFORM_CONFIGURATION: false,
      VIEW_AUDIT_LOGS: false,
    },
    USER: {
      MANAGE_USERS: false,
      MANAGE_PROJECTS: false,
      CONTENT_MANAGEMENT: false,
      SUPPORT_TICKETS: true,
      VIEW_REPORTS: false,
      MANAGE_OWN_PROFILE: true,
      PLATFORM_CONFIGURATION: false,
      VIEW_AUDIT_LOGS: false,
    },
  };

  for (const role of ["ADMIN", "USER"]) {
    for (const module of modules) {
      await prisma.rolePermission.upsert({
        where: {
          role_module: {
            role,
            module,
          },
        },
        update: {},
        create: {
          role,
          module,
          enabled: defaults[role][module],
        },
      });
    }
  }

  console.log("Default permissions ready");
};

// Start Server
const startServer = async () => {
  try {
    await prisma.$connect();
    console.log("Database connected successfully");

    await seedDefaultAccounts();

    // IMPORTANT: Seed permissions
    await seedDefaultPermissions();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

startServer();
