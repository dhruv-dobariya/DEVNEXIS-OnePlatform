import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../Context/AuthContext";
import {
  FolderKanban,
  Clock,
  Activity,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const API = "http://localhost:5000/api";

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

const DashboardHome = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState({
    totalProjects: 0,
    plannedProjects: 0,
    inProgressProjects: 0,
    completedProjects: 0,
    recentProjects: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get(`${API}/dashboard/user`, {
          withCredentials: true,
        });
        setDashboard(response.data.dashboard || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load user dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <p className="p-4 text-slate-600">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="p-4 text-red-600">{error}</p>;
  }

  const stats = [
    {
      title: "Total Projects",
      value: dashboard.totalProjects ?? 0,
      icon: FolderKanban,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Pending",
      value: dashboard.plannedProjects ?? 0,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "In Progress",
      value: dashboard.inProgressProjects ?? 0,
      icon: Activity,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Completed",
      value: dashboard.completedProjects ?? 0,
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome, {user?.name || "User"}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Overview of your assigned projects and current progress.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
            >
              <div className={`inline-flex p-2.5 rounded-xl ${item.color}`}>
                <Icon size={22} />
              </div>
              <p className="text-xs font-medium text-slate-500 mt-3">
                {item.title}
              </p>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Recent Projects */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-800">Recent Assigned Projects</h2>
          <Link
            to="/portal/projects"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
          >
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="p-4">Project</th>
                <th className="p-4">Deadline</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dashboard.recentProjects?.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50/60">
                  <td className="p-4 font-semibold text-slate-900">
                    {project.title}
                  </td>
                  <td className="p-4 text-slate-600 text-xs">
                    {project.dueDate
                      ? new Date(project.dueDate).toLocaleDateString()
                      : "TBD"}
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
                </tr>
              ))}

              {(!dashboard.recentProjects ||
                dashboard.recentProjects.length === 0) && (
                <tr>
                  <td colSpan="3" className="p-8 text-center text-slate-500 text-sm">
                    No projects assigned yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
