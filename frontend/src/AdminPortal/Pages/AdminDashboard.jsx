
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  FolderKanban,
  CheckCircle,
  Activity,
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

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    activeUsers: 0,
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
        const response = await axios.get(`${API}/dashboard/admin`, {
          withCredentials: true,
        });

        setDashboard(response.data.dashboard || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <p>Loading admin dashboard...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const stats = [
    {
      title: "Total Users",
      value: dashboard.totalUsers,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Active Users",
      value: dashboard.activeUsers,
      icon: Activity,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Total Projects",
      value: dashboard.totalProjects,
      icon: FolderKanban,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Completed Projects",
      value: dashboard.completedProjects,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Overview of your DEVNEXIS platform
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="bg-white p-5 rounded-xl border">
              <div className={`inline-flex p-3 rounded-xl ${item.color}`}>
                <Icon size={24} />
              </div>

              <p className="text-sm text-gray-500 mt-3">
                {item.title}
              </p>

              <h2 className="text-2xl font-bold mt-1">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="font-semibold text-gray-800">
            Recent Projects
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Project</th>
                <th className="p-4">Assigned Users</th>
                <th className="p-4">Deadline</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {dashboard.recentProjects?.map((project) => (
                <tr key={project.id} className="border-t">
                  <td className="p-4 font-medium">
                    {project.title}
                  </td>

                  <td className="p-4">
                    {project.members
                      ?.map((member) => member.user?.name)
                      .filter(Boolean)
                      .join(", ") || "Unassigned"}
                  </td>

                  <td className="p-4">
                    {project.dueDate
                      ? new Date(project.dueDate).toLocaleDateString()
                      : "—"}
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

              {dashboard.recentProjects?.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No projects found.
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

export default AdminDashboard;
