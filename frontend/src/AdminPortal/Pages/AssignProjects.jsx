import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, FolderKanban, CheckCircle2, RotateCcw, X } from "lucide-react";

const API = "http://localhost:5000/api";

const getTodayDateInput = () => {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offsetMs).toISOString().split("T")[0];
};

const formatDateValue = (value) => {
  if (!value) return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleDateString();
};

const statusLabels = {
  pending: "Pending",
  panding: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  approved: "Approved",
};

const statusStyles = {
  pending: "bg-amber-100 text-amber-800 border-amber-300",
  panding: "bg-amber-100 text-amber-800 border-amber-300",
  in_progress: "bg-blue-100 text-blue-800 border-blue-300",
  completed: "bg-purple-100 text-purple-800 border-purple-300",
  approved: "bg-emerald-100 text-emerald-800 border-emerald-300",
};

const priorityStyles = {
  high: "bg-red-100 text-red-700 border-red-300",
  medium: "bg-amber-100 text-amber-800 border-amber-300",
  low: "bg-sky-100 text-sky-800 border-sky-300",
};

const AssignProjects = () => {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [startDate, setStartDate] = useState(() => getTodayDateInput());
  const [dueDate, setDueDate] = useState("");
  const [userIds, setUserIds] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Review Modal State
  const [reviewingProject, setReviewingProject] = useState(null);
  const [adminFeedback, setAdminFeedback] = useState("");
  const [reviewSaving, setReviewSaving] = useState(false);

  const resetAssignForm = () => {
    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setStartDate(getTodayDateInput());
    setDueDate("");
    setUserIds([]);
  };

  // Fetch projects and assignable users
  const fetchData = async () => {
    try {
      setError("");

      const [projectResponse, userResponse] = await Promise.all([
        axios.get(`${API}/projects`, {
          withCredentials: true,
        }),
        axios.get(`${API}/projects/assignable-users`, {
          withCredentials: true,
        }),
      ]);

      setProjects(projectResponse.data.projects || []);
      setUsers(userResponse.data.users || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load project data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUserChange = (id) => {
    setUserIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userIds.length === 0) {
      alert("Please select at least one user.");
      return;
    }

    if (startDate && dueDate && dueDate < startDate) {
      alert("Deadline cannot be earlier than the start date.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await axios.post(
        `${API}/projects`,
        {
          title: title.trim(),
          description,
          priority,
          startDate: startDate || null,
          dueDate: dueDate || null,
          userIds: userIds.map(Number),
        },
        {
          withCredentials: true,
        }
      );

      alert("Project assigned successfully!");

      resetAssignForm();
      setShowModal(false);

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to assign project"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReviewSubmit = async (newStatus) => {
    if (!reviewingProject) return;

    if (newStatus === "in_progress" && !adminFeedback.trim()) {
      alert("Please enter feedback explaining the requested changes.");
      return;
    }

    try {
      setReviewSaving(true);
      setError("");
      await axios.patch(
        `${API}/projects/${reviewingProject.id}/review`,
        {
          status: newStatus,
          adminFeedback: adminFeedback.trim(),
        },
        { withCredentials: true }
      );
      setReviewingProject(null);
      setAdminFeedback("");
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to review project");
    } finally {
      setReviewSaving(false);
    }
  };

  if (loading) return <p>Loading projects...</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Manage Projects
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Assign projects to registered users.
          </p>
        </div>

        <button
          onClick={() => {
            resetAssignForm();
            setShowModal(true);
          }}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl"
        >
          <Plus size={18} />
          Assign Project
        </button>
      </div>

      {error && (
        <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
          {error}
        </p>
      )}

      <div className="bg-white border rounded-2xl overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="font-bold">
            All Projects ({projects.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-4">Project</th>
                <th className="p-4">Assigned Users</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Start Date</th>
                <th className="p-4">Deadline</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Review</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {projects.map((project) => (
                <tr key={project.id}>
                  <td className="p-4 max-w-[220px]">
                    <p className="font-semibold text-slate-900 break-words [overflow-wrap:anywhere]">
                      {project.title}
                    </p>
                    {project.completionNote && (
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1 break-all">
                        Work: {project.completionNote}
                      </p>
                    )}
                  </td>

                  <td className="p-4">
                    {project.members?.length > 0
                      ? project.members
                          .map((member) => member.user?.name)
                          .filter(Boolean)
                          .join(", ")
                      : "Unassigned"}
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase ${
                        priorityStyles[(project.priority || "medium").toLowerCase()] ||
                        "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {project.priority || "medium"}
                    </span>
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    {formatDateValue(project.startDate)}
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    {formatDateValue(project.dueDate)}
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        statusStyles[project.status] ||
                        "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {statusLabels[project.status] || project.status}
                    </span>
                  </td>

                  <td className="p-4 text-center">
                    {project.status === "completed" ? (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewingProject(project);
                          setAdminFeedback(project.adminFeedback || "");
                        }}
                        className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-lg transition cursor-pointer"
                      >
                        Review Work
                      </button>
                    ) : project.status === "approved" ? (
                      <span className="text-xs font-semibold text-emerald-600">
                        Approved
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))}

              {projects.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-10 text-center">
                    <FolderKanban
                      className="mx-auto text-slate-300 mb-2"
                      size={36}
                    />
                    No projects found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="font-bold text-lg mb-4">
              Assign New Project
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Project Name
                </label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter project name"
                  className="w-full border rounded-xl p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Project description"
                  className="w-full border rounded-xl p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Assign Users
                </label>

                <div className="max-h-36 overflow-y-auto border rounded-xl p-3 space-y-2">
                  {users.map((item) => (
                    <label
                      key={item.id}
                      className="flex items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={userIds.includes(item.id)}
                        onChange={() => handleUserChange(item.id)}
                      />
                      {item.name} ({item.email})
                    </label>
                  ))}

                  {users.length === 0 && (
                    <p className="text-sm text-red-500">
                      No registered users found.
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full border rounded-xl p-3 text-sm"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full border rounded-xl p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Deadline
                </label>
                <input
                  type="date"
                  value={dueDate}
                  min={startDate || undefined}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full border rounded-xl p-3 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || users.length === 0}
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Assign Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Review Completed Work Modal */}
      {reviewingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="font-bold text-lg text-slate-900">
                Review Project Completion
              </h3>
              <button
                type="button"
                onClick={() => setReviewingProject(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <p className="font-bold text-slate-900">{reviewingProject.title}</p>
              <p className="text-xs text-slate-500">
                Assigned to:{" "}
                {reviewingProject.members
                  ?.map((m) => m.user?.name)
                  .filter(Boolean)
                  .join(", ") || "Unassigned"}
              </p>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl max-h-36 overflow-y-auto">
                <p className="text-xs font-semibold text-slate-700 mb-1">
                  User Submitted Completion Details:
                </p>
                <p className="text-xs text-slate-600 whitespace-pre-wrap break-all">
                  {reviewingProject.completionNote || "No details provided."}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Admin Feedback (Required if requesting changes)
              </label>
              <textarea
                rows={3}
                placeholder="Add approval note or explain requested changes..."
                value={adminFeedback}
                onChange={(e) => setAdminFeedback(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t">
              <button
                type="button"
                disabled={reviewSaving}
                onClick={() => handleReviewSubmit("in_progress")}
                className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                <RotateCcw size={14} />
                Request Changes
              </button>
              <button
                type="button"
                disabled={reviewSaving}
                onClick={() => handleReviewSubmit("approved")}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                <CheckCircle2 size={14} />
                {reviewSaving ? "Saving..." : "Approve Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignProjects;