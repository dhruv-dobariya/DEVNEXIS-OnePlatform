import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";

// Auth Context
import { AuthProvider } from "./Context/AuthContext";
import ProtectedRoute from "./Routes/ProtectedRoute";

// Shared Admin Data Context
import { AdminDataProvider } from "./AdminPortal/Context/AdminDataContext.jsx";

// Public Components
import Navbar from "./componets/Navbar/Navbar";
import Home from "./page/Home";
import About from "./page/About";
import Footer from "./componets/footer/Footer";
import Service from "./page/Service";
import Projects from "./page/Projects";
import TechStack from "./page/TechStack";
import Career from "./page/Career";
import Contact from "./page/Contact";
import Login from "./page/Login";
import Register from "./page/Register";

// User Portal
import UserPortalLayout from "./UserPortal/Layouts/UserPortalLayout";
import DashboardHome from "./UserPortal/Pages/DashboardHome.jsx";
import AssignedProjects from "./UserPortal/Pages/AssignedProjects.jsx";
import SupportTickets from "./UserPortal/Pages/SupportTickets.jsx";
import Notifications from "./UserPortal/Pages/Notifications.jsx";
import UserProfile from "./UserPortal/Pages/UserProfile.jsx";
import UserSettings from "./UserPortal/Pages/UserSettings.jsx";

// Admin Portal
import AdminPortalLayout from "./AdminPortal/Layouts/AdminPortalLayout.jsx";
import AdminDashboard from "./AdminPortal/Pages/AdminDashboard.jsx";
import AdminUsers from "./AdminPortal/Pages/AdminUsers.jsx";
import AssignProjects from "./AdminPortal/Pages/AssignProjects.jsx";
import AdminTickets from "./AdminPortal/Pages/AdminTickets.jsx";
import AdminSettings from "./AdminPortal/Pages/AdminSettings.jsx";
import AdminMessages from "./AdminPortal/Pages/AdminMessages.jsx";

// Owner Portal
import OwnerLayout from "./OwnerPortal/Layout/OwnerLayout";
import OwnerDashboard from "./OwnerPortal/Pages/OwnerDashboard";
import OwnerAssignments from "./OwnerPortal/Pages/OwnerAssignments";
import OwnerPermissions from "./OwnerPortal/Pages/OwnerPermissions";
import OwnerAuditLogs from "./OwnerPortal/Pages/OwnerAuditLogs";
import OwnerConfiguration from "./OwnerPortal/Pages/OwnerConfiguration";
import OwnerAnalytics from "./OwnerPortal/Pages/OwnerAnalytics";
import OwnerMessages from "./OwnerPortal/Pages/OwnerMessages.jsx";


const AppShell = () => {
  const { pathname } = useLocation();

  // Hide public Navbar and Footer inside all portals
  const isPortal =
    pathname.startsWith("/portal") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/owner");

  return (
    <>
      {!isPortal && <Navbar />}

      <Routes>
        {/* PUBLIC WEBSITE */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/project" element={<Projects />} />
        <Route path="/tech-stack" element={<TechStack />} />
        <Route path="/careers" element={<Career />} />
       <Route path="/contact" element={<Contact />} />

        {/* AUTHENTICATION */}
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Register />} />

        {/* USER PORTAL */}
        <Route
          path="/portal"
          element={
            <ProtectedRoute allowedRole="USER">
              <UserPortalLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="projects" element={<AssignedProjects />} />
          <Route path="tickets" element={<SupportTickets />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="settings" element={<UserSettings />} />
        </Route>

        {/* ADMIN PORTAL */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminPortalLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="assign-projects" element={<AssignProjects />} />
          <Route path="tickets" element={<AdminTickets />} />
          <Route path="Messages" element={<AdminMessages/>}/>
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* OWNER / SUPER ADMIN PORTAL */}
        <Route
          path="/owner"
          element={
            <ProtectedRoute allowedRoles={["OWNER"]}>
              <OwnerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<OwnerDashboard />} />
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="assignments" element={<OwnerAssignments />} />
          <Route path="permissions" element={<OwnerPermissions />} />
          <Route path="messages" element={<OwnerMessages/>}></Route>
          <Route path="audit-logs" element={<OwnerAuditLogs />} />
          <Route path="configuration" element={<OwnerConfiguration />} />
          <Route path="analytics" element={<OwnerAnalytics />} />
        </Route>
      </Routes>

      {!isPortal && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AdminDataProvider>
        <AppShell />
      </AdminDataProvider>
    </AuthProvider>
  );
};

export default App;
