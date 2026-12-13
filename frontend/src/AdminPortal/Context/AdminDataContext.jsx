import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AdminDataContext = createContext();

// Default registered users for testing
const initialUsers = [
  {
    id: 1,
    name: "Rahul Patel",
    email: "rahul@gmail.com",
    status: "Active",
  },
  {
    id: 2,
    name: "Amit Shah",
    email: "amit@gmail.com",
    status: "Active",
  },
  {
    id: 3,
    name: "Priya Patel",
    email: "priya@gmail.com",
    status: "Inactive",
  },
];

// Default projects
const initialProjects = [
  {
    id: 1,
    name: "E-commerce Website",
    userId: 1,
    userEmail: "rahul@gmail.com",
    status: "In Progress",
    assignedDate: "2026-11-20",
    deadline: "2026-12-15",
  },
  {
    id: 2,
    name: "Portfolio Website",
    userId: 2,
    userEmail: "amit@gmail.com",
    status: "Pending",
    assignedDate: "2026-11-22",
    deadline: "2026-12-20",
  },
];

// Default support tickets
const initialTickets = [
  {
    id: "TCK-101",
    subject: "Login Problem on Safari",
    description: "I am unable to sign in from my iOS Safari browser.",
    userId: 1,
    userName: "Rahul Patel",
    userEmail: "rahul@gmail.com",
    priority: "High",
    status: "Open",
    adminRemark: "",
    createdAt: "2026-11-24",
  },
  {
    id: "TCK-102",
    subject: "Request Project Milestone Timeline",
    description: "Please share the upcoming delivery schedule for the UI components.",
    userId: 2,
    userName: "Amit Shah",
    userEmail: "amit@gmail.com",
    priority: "Medium",
    status: "In Progress",
    adminRemark: "Schedule shared with team, review in progress.",
    createdAt: "2026-11-25",
  },
];

export const AdminDataProvider = ({ children }) => {
  // 1. Users state with localStorage
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem("adminUsers");
      return saved ? JSON.parse(saved) : initialUsers;
    } catch {
      return initialUsers;
    }
  });

  // 2. Projects state with localStorage
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem("adminProjects");
      return saved ? JSON.parse(saved) : initialProjects;
    } catch {
      return initialProjects;
    }
  });

  // 3. Tickets state with localStorage
  const [tickets, setTickets] = useState(() => {
    try {
      const saved = localStorage.getItem("adminTickets");
      return saved ? JSON.parse(saved) : initialTickets;
    } catch {
      return initialTickets;
    }
  });

  // Sync to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("adminUsers", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("adminProjects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("adminTickets", JSON.stringify(tickets));
  }, [tickets]);

  // User Actions
  const addUser = (user) => {
    setUsers((prev) => [...prev, { ...user, id: Date.now() }]);
  };

  const updateUser = (id, updatedUser) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, ...updatedUser } : user))
    );
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  // Project Actions
  const addProject = (project) => {
    const newProject = {
      ...project,
      id: Date.now(),
      assignedDate: project.assignedDate || new Date().toISOString().slice(0, 10),
    };
    setProjects((prev) => [...prev, newProject]);
  };

  const updateProject = (id, data) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === id ? { ...project, ...data } : project
      )
    );
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  // Ticket Actions (used by both User Portal and Admin Portal)
  const addTicket = (ticket) => {
    const newTicket = {
      ...ticket,
      id: ticket.id || `TCK-${Math.floor(100 + Math.random() * 900)}`,
      status: ticket.status || "Open",
      priority: ticket.priority || "Medium",
      adminRemark: ticket.adminRemark || "",
      createdAt: ticket.createdAt || new Date().toISOString().slice(0, 10),
    };
    setTickets((prev) => [newTicket, ...prev]);
  };

  const updateTicket = (id, dataOrStatus) => {
    const updates =
      typeof dataOrStatus === "string" ? { status: dataOrStatus } : dataOrStatus;

    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === id ? { ...ticket, ...updates } : ticket
      )
    );
  };

  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
  };

  return (
    <AdminDataContext.Provider
      value={{
        users,
        projects,
        tickets,
        addUser,
        updateUser,
        deleteUser,
        addProject,
        updateProject,
        deleteProject,
        addTicket,
        updateTicket,
        deleteTicket,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
};

export const useAdminData = () => {
  return useContext(AdminDataContext);
};
