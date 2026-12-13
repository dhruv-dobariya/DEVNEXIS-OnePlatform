
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  ShieldCheck,
  FolderKanban,
  Activity,
} from "lucide-react";

const API = "http://localhost:5000/api";

const OwnerDashboard = () => {
  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalAdmins: 0,
    totalProjects: 0,
    inProgressProjects: 0,
    completedProjects: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await axios.get(`${API}/dashboard/owner`, {
          withCredentials: true,
        });

        setDashboard(response.data.dashboard || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load owner dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <p>Loading owner dashboard...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const stats = [
    {
      title: "Total Users",
      value: dashboard.totalUsers,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Admins",
      value: dashboard.totalAdmins,
      icon: ShieldCheck,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Total Projects",
      value: dashboard.totalProjects,
      icon: FolderKanban,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "In Progress Projects",
      value: dashboard.inProgressProjects,
      icon: Activity,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Platform Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Welcome to DEVNEXIS Owner Dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className={`mb-4 inline-flex rounded-xl p-3 ${item.color}`}>
                <Icon size={25} />
              </div>

              <p className="text-sm text-slate-500">{item.title}</p>

              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border bg-white p-6">
        <h2 className="text-lg font-bold text-slate-800">
          Project Summary
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
          <div className="p-4 rounded-xl bg-slate-50">
            <p className="text-sm text-slate-500">
              In Progress Projects
            </p>
            <p className="text-2xl font-bold mt-2">
              {dashboard.inProgressProjects}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50">
            <p className="text-sm text-slate-500">
              Completed Projects
            </p>
            <p className="text-2xl font-bold mt-2">
              {dashboard.completedProjects}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
