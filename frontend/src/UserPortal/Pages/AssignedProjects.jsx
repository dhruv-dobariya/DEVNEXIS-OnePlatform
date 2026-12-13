import { useEffect, useState } from "react";
import axios from "axios";
import {
  FolderKanban,
  Calendar,
  Clock,
  Play,
  CheckCircle2,
  X,
  MessageSquare,
} from "lucide-react";

const API = "http://localhost:5000/api";

const formatDateValue = (value, fallback = "—") => {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed.toLocaleDateString();
};

const statusLabels = {
  panding: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  approved: "Approved",
};

const statusStyles = {
  panding: "bg-amber-100 text-amber-800 border-amber-300",
  in_progress: "bg-blue-100 text-blue-800 border-blue-300",
  completed: "bg-purple-100 text-purple-800 border-purple-300",
  approved: "bg-emerald-100 text-emerald-800 border-emerald-300",
};

const cardBorderStyles = {
  panding: "border-amber-200 border-l-4 border-l-amber-500",
  in_progress: "border-blue-200 border-l-4 border-l-blue-600",
  completed: "border-purple-200 border-l-4 border-l-purple-600",
  approved: "border-emerald-200 border-l-4 border-l-emerald-500",
};

const priorityStyles = {
  high: "bg-red-100 text-red-700 border-red-300",
  medium: "bg-amber-100 text-amber-800 border-amber-300",
  low: "bg-sky-100 text-sky-800 border-sky-300",
};

const AssignedProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);

  // Completion modal state
  const [completingProject, setCompletingProject] = useState(null);
  const [completionNote, setCompletionNote] = useState("");

  const fetchMyProjects = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(`${API}/projects/my-projects`, {
        withCredentials: true,
      });
      setProjects(response.data.projects || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load your assigned projects"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProjects();
  }, []);

  // Step 3: Start Project (Pending -> In Progress)
  const handleStartProject = async (projectId) => {
    try {
      setUpdatingId(projectId);
      setError("");
      await axios.patch(
        `${API}/projects/${projectId}/status`,
        { status: "in_progress" },
        { withCredentials: true }
      );
      await fetchMyProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to start project");
    } finally {
      setUpdatingId(null);
    }
  };

  // Step 4: Mark as Completed with work details (In Progress -> Completed)
  const handleCompleteSubmit = async (e) => {
    e.preventDefault();
    if (!completingProject) return;

    try {
      setUpdatingId(completingProject.id);
      setError("");
      await axios.patch(
        `${API}/projects/${completingProject.id}/status`,
        {
          status: "completed",
          completionNote: completionNote.trim() || "Work completed.",
        },
        { withCredentials: true }
      );
      setCompletingProject(null);
      setCompletionNote("");
      await fetchMyProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to complete project");
    } finally {
      setUpdatingId(null);
    }
  };

  const displayedProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.status === filter);

  if (loading) {
    return <p className="p-4 text-slate-600">Loading assigned projects...</p>;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Assigned Projects
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Start assigned projects, submit your work, and track admin approval.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { key: "All", label: "All", activeClass: "bg-slate-900 text-white" },
            { key: "panding", label: "Pending", activeClass: "bg-amber-500 text-white" },
            { key: "in_progress", label: "In Progress", activeClass: "bg-blue-600 text-white" },
            { key: "completed", label: "Completed", activeClass: "bg-purple-600 text-white" },
            { key: "approved", label: "Approved", activeClass: "bg-emerald-600 text-white" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                filter === tab.key
                  ? `${tab.activeClass} shadow-sm`
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</p>
      )}

      {projects.length === 0 ? (
        <div className="bg-white p-10 rounded-xl border border-slate-200 text-center shadow-sm">
          <FolderKanban className="mx-auto text-slate-300 mb-3" size={44} />
          <h3 className="text-base font-bold text-slate-800">
            No projects assigned yet
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            When an administrator assigns you a project, it will appear here.
          </p>
        </div>
      ) : displayedProjects.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-sm text-slate-500">
          No projects found with status "{statusLabels[filter] || filter}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedProjects.map((project) => {
            const isPending = project.status === "panding";
            const isInProgress = project.status === "in_progress";
            const isCompleted = project.status === "completed";
            const isApproved = project.status === "approved";
            const priorityKey = (project.priority || "medium").toLowerCase();

            const progressPercent = isApproved
              ? 100
              : isCompleted
              ? 85
              : isInProgress
              ? 50
              : 15;

            return (
              <div
                key={project.id}
                className={`bg-white p-4 rounded-xl border shadow-sm space-y-2.5 hover:shadow-md transition flex flex-col justify-between min-w-0 overflow-hidden ${
                  cardBorderStyles[project.status] || "border-slate-200"
                }`}
              >
                <div className="space-y-2.5 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md shrink-0">
                      Project #{project.id}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${
                        statusStyles[project.status] ||
                        "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {statusLabels[project.status] || project.status}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-base font-bold text-slate-900 break-words [overflow-wrap:anywhere]">
                      {project.title}
                    </h2>
                    {project.description && (
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2 break-words [overflow-wrap:anywhere]">
                        {project.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border uppercase shrink-0 ${
                        priorityStyles[priorityKey] ||
                        "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {priorityKey}
                    </span>

                    <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <Calendar size={12} className="text-slate-400 shrink-0" />
                        <span>Start: {formatDateValue(project.startDate)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <Clock size={12} className="text-slate-400 shrink-0" />
                        <span>Due: {formatDateValue(project.dueDate, "TBD")}</span>
                      </span>
                    </div>
                  </div>

                  {/* Show submitted completion note (compact, no overflow) */}
                  {project.completionNote && (isCompleted || isApproved) && (
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 min-w-0 overflow-hidden">
                      <p className="font-semibold text-slate-900 text-[11px] mb-0.5">
                        Submitted Work:
                      </p>
                      <p className="text-[11px] text-slate-600 line-clamp-2 break-all">
                        {project.completionNote}
                      </p>
                    </div>
                  )}

                  {/* Show Admin Feedback (if changes requested or approved with note) */}
                  {project.adminFeedback && (
                    <div
                      className={`p-2.5 rounded-lg border text-xs flex items-start gap-1.5 min-w-0 overflow-hidden ${
                        isApproved
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                          : "bg-amber-50 border-amber-200 text-amber-800"
                      }`}
                    >
                      <MessageSquare size={14} className="shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <span className="font-semibold text-[11px] block">
                          {isApproved ? "Admin Approval Note:" : "Changes Requested:"}
                        </span>
                        <p className="text-[11px] line-clamp-2 break-all">
                          {project.adminFeedback}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3 pt-1">
                  <div>
                    <div className="flex justify-between text-[11px] font-medium text-slate-600 mb-1">
                      <span>Progress</span>
                      <span>{progressPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isApproved
                            ? "bg-emerald-500"
                            : isCompleted
                            ? "bg-purple-600"
                            : isInProgress
                            ? "bg-blue-600"
                            : "bg-amber-500"
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Lifecycle Action Buttons */}
                  {isPending && (
                    <button
                      type="button"
                      disabled={updatingId === project.id}
                      onClick={() => handleStartProject(project.id)}
                      className="w-full flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold py-2 rounded-lg transition cursor-pointer"
                    >
                      <Play size={14} />
                      {updatingId === project.id ? "Starting..." : "Start Project"}
                    </button>
                  )}

                  {isInProgress && (
                    <button
                      type="button"
                      disabled={updatingId === project.id}
                      onClick={() => {
                        setCompletingProject(project);
                        setCompletionNote(project.completionNote || "");
                      }}
                      className="w-full flex items-center justify-center gap-1.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-semibold py-2 rounded-lg transition cursor-pointer"
                    >
                      <CheckCircle2 size={14} />
                      Mark as Completed
                    </button>
                  )}

                  {isCompleted && (
                    <p className="text-center text-[11px] font-semibold text-purple-700 bg-purple-50 border border-purple-200 py-1.5 rounded-lg">
                      Waiting for Admin Review
                    </p>
                  )}

                  {isApproved && (
                    <p className="text-center text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 py-1.5 rounded-lg">
                      Approved by Admin
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Mark as Completed Modal */}
      {completingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="font-bold text-lg text-slate-900">
                Submit Completed Work
              </h3>
              <button
                type="button"
                onClick={() => setCompletingProject(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCompleteSubmit} className="space-y-4 mt-4">
              <p className="text-sm font-semibold text-slate-800">
                Project: {completingProject.title}
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Completion Details / Work Summary *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe the completed work, links, or notes for the Admin..."
                  value={completionNote}
                  onChange={(e) => setCompletionNote(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCompletingProject(null)}
                  className="px-4 py-2 border rounded-xl text-sm font-semibold text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingId === completingProject.id}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-xl text-sm font-semibold cursor-pointer"
                >
                  {updatingId === completingProject.id
                    ? "Submitting..."
                    : "Submit & Complete"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignedProjects;