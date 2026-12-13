import { useState, useEffect } from "react";
import axios from "axios";
import {
  Users,
  ClipboardList,
  Plus,
  Trash2,
  X,
  CheckCircle2,
  Clock,
} from "lucide-react";

const STORAGE_KEY = "ownerAdminAssignments";

const priorityStyles = {
  High: "bg-red-100 text-red-700 border-red-200",
  Medium: "bg-amber-100 text-amber-800 border-amber-200",
  Low: "bg-blue-100 text-blue-800 border-blue-200",
};

const statusStyles = {
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  "In Progress": "bg-blue-100 text-blue-800 border-blue-200",
  Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

const OwnerAssignments = () => {
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [userError, setUserError] = useState("");

  // Admin Work Assignments (saved in localStorage)
  const [assignments, setAssignments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal Form State
  const [showModal, setShowModal] = useState(false);
  const [workTitle, setWorkTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedAdmin, setAssignedAdmin] = useState("Admin (admin123@gmail.com)");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");

  // Save assignments to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
  }, [assignments]);

  // Fetch all registered users from Backend API
  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      setUserError("");
      try {
        const res = await axios.get("http://localhost:5000/api/users", {
          withCredentials: true,
        });
        setUsers(res.data?.users || []);
      } catch (err) {
        setUserError("Could not load users from backend server.");
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  // List of admins from backend + default admin
  const adminUsers = users.filter((u) => u.role === "ADMIN");

  const handleAssignWork = (e) => {
    e.preventDefault();
    if (!workTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: workTitle.trim(),
      description: description.trim(),
      adminName: assignedAdmin,
      priority,
      deadline: deadline || "2026-12-31",
      status: "Pending",
      assignedDate: new Date().toISOString().slice(0, 10),
    };

    setAssignments((prev) => [newTask, ...prev]);
    setWorkTitle("");
    setDescription("");
    setPriority("Medium");
    setDeadline("");
    setShowModal(false);
  };

  const handleStatusChange = (id, newStatus) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const handleDeleteWork = (id) => {
    if (window.confirm("Delete this admin work assignment?")) {
      setAssignments((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Users &amp; Assign Admin Work
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            View all registered users and assign tasks to Admins.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl transition shadow-sm cursor-pointer"
        >
          <Plus size={18} />
          Assign Work to Admin
        </button>
      </div>

      {/* SECTION 1: Admin Work Assignments */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center gap-2">
          <ClipboardList className="text-blue-600" size={20} />
          <h2 className="font-bold text-slate-800 text-base">
            Assigned Admin Work ({assignments.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
              <tr>
                <th className="p-4">Work Title</th>
                <th className="p-4">Assigned Admin</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Deadline</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assignments.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/60 transition">
                  <td className="p-4 max-w-xs">
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    {item.description && (
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </td>
                  <td className="p-4 font-medium text-slate-700">
                    {item.adminName}
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        priorityStyles[item.priority] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {item.priority}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600">{item.deadline}</td>
                  <td className="p-4">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value)
                      }
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border outline-none cursor-pointer ${
                        statusStyles[item.status] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleDeleteWork(item.id)}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition cursor-pointer"
                      title="Delete Work"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {assignments.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-500">
                    No admin work assigned yet. Click "Assign Work to Admin" to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 2: Registered & Logged-in Users List (from Backend) */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="text-blue-600" size={20} />
            <h2 className="font-bold text-slate-800 text-base">
              Registered Users ({users.length})
            </h2>
          </div>
        </div>

        {loadingUsers ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Loading users...
          </div>
        ) : userError ? (
          <div className="p-8 text-center text-sm text-red-600">
            {userError}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/60 transition">
                    <td className="p-4 font-semibold text-slate-700">#{u.id}</td>
                    <td className="p-4 font-semibold text-slate-900">{u.name}</td>
                    <td className="p-4 text-slate-600">{u.email}</td>
                    <td className="p-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          u.role === "ADMIN"
                            ? "bg-purple-100 text-purple-700"
                            : u.role === "OWNER"
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          u.status === "ACTIVE"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {u.status === "ACTIVE" ? (
                          <CheckCircle2 size={12} />
                        ) : (
                          <Clock size={12} />
                        )}
                        {u.status}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-slate-500">
                      {u.createdAt ? u.createdAt.slice(0, 10) : "—"}
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-500">
                      No registered users found in database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal: Assign Work to Admin */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-900">
                Assign Work to Admin
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAssignWork} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Work Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Review New Client Registrations"
                  value={workTitle}
                  onChange={(e) => setWorkTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Select Admin
                </label>
                <select
                  value={assignedAdmin}
                  onChange={(e) => setAssignedAdmin(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Admin (admin123@gmail.com)">
                    Admin (admin123@gmail.com)
                  </option>
                  {adminUsers.map((admin) => (
                    <option
                      key={admin.id}
                      value={`${admin.name} (${admin.email})`}
                    >
                      {admin.name} ({admin.email})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    Deadline
                  </label>
                  <input
                    type="date"
                    required
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Instructions / Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the task details for the Admin..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Assign Work
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerAssignments;
