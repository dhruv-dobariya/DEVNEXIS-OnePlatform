import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  FolderKanban,
  Ticket,
  ShieldCheck,
  ChartNoAxesCombined,
} from "lucide-react";

const API = "http://localhost:5000/api/owner/analytics";

const OwnerAnalytics = () => {
  const [data, setData] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalAdmins: 0,
    totalProjects: 0,
    pendingProjects: 0,
    inProgressProjects: 0,
    completedProjects: 0,
    totalTickets: 0,
    openTickets: 0,
    resolvedTickets: 0,
    totalMessages: 0,
    activeUserRate: 0,
    projectCompletionRate: 0,
    ticketResolutionRate: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(API, { withCredentials: true });
        if (res.data?.analytics) {
          setData(res.data.analytics);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return <p className="p-4 text-slate-600">Loading analytics...</p>;
  }

  const metrics = [
    {
      title: "Total Users",
      value: data.totalUsers,
      sub: `${data.activeUsers} active`,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Projects",
      value: data.totalProjects,
      sub: `${data.completedProjects} completed`,
      icon: FolderKanban,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Support Tickets",
      value: data.totalTickets,
      sub: `${data.openTickets} open`,
      icon: Ticket,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Total Admins",
      value: data.totalAdmins,
      sub: `${data.totalMessages} owner msgs`,
      icon: ShieldCheck,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  const projectBars = [
    {
      label: "Pending",
      count: data.pendingProjects,
      percent:
        data.totalProjects > 0
          ? Math.round((data.pendingProjects / data.totalProjects) * 100)
          : 0,
      color: "bg-amber-500",
    },
    {
      label: "In Progress",
      count: data.inProgressProjects,
      percent:
        data.totalProjects > 0
          ? Math.round((data.inProgressProjects / data.totalProjects) * 100)
          : 0,
      color: "bg-blue-600",
    },
    {
      label: "Completed / Approved",
      count: data.completedProjects,
      percent:
        data.totalProjects > 0
          ? Math.round((data.completedProjects / data.totalProjects) * 100)
          : 0,
      color: "bg-emerald-500",
    },
  ];

  const performance = [
    { label: "Active Users Rate", value: data.activeUserRate },
    { label: "Project Completion Rate", value: data.projectCompletionRate },
    { label: "Ticket Resolution Rate", value: data.ticketResolutionRate },
  ];

  return (
    <div className="w-full space-y-5 p-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">
            Platform Analytics
          </h1>
          <p className="text-xs text-slate-500">
            Live metrics from your PostgreSQL users, projects, and tickets.
          </p>
        </div>

        <ChartNoAxesCombined className="text-blue-600" size={24} />
      </div>

      {error && (
        <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</p>
      )}

      {/* METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {metrics.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-xl border bg-white p-4 shadow-sm"
            >
              <div className={`rounded-xl p-2.5 ${item.color}`}>
                <Icon size={20} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs text-slate-500">{item.title}</p>
                <h2 className="text-2xl font-bold text-slate-800">
                  {item.value}
                </h2>
                <p className="text-[11px] text-slate-400">{item.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* BREAKDOWN & PERFORMANCE */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-base font-bold text-slate-800">
            Project Status Breakdown
          </h2>

          <div className="space-y-4">
            {projectBars.map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-slate-700">
                    {item.label}
                  </span>
                  <span className="text-slate-500">
                    {item.count} ({item.percent}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-base font-bold text-slate-800">
            Platform Performance
          </h2>

          <div className="space-y-4">
            {performance.map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-slate-700">
                    {item.label}
                  </span>
                  <span className="font-semibold text-slate-700">
                    {item.value}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerAnalytics;
