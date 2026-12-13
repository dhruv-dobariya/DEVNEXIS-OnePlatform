import { useEffect, useState } from "react";
import axios from "axios";
import { Search, RefreshCw } from "lucide-react";

const API = "http://localhost:5000/api/owner/audit-logs";

const OwnerAuditLogs = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("All");

  const fetchLogs = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API, { withCredentials: true });
      setAuditLogs(res.data?.logs || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load audit logs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch = [log.user, log.action, log.module]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesModule =
      moduleFilter === "All" || log.module === moduleFilter;

    return matchesSearch && matchesModule;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Audit Logs</h1>
          <p className="mt-1 text-sm text-slate-500">
            Live platform activity from users, projects, tickets, messages, and permissions.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchLogs}
          className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl transition cursor-pointer self-start"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh Logs
        </button>
      </div>

      {error && (
        <p className="bg-red-50 text-red-600 p-3 rounded-xl text-sm">{error}</p>
      )}

      <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
        <div className="flex flex-col justify-between gap-4 border-b p-5 sm:flex-row">
          <div>
            <h2 className="font-bold text-slate-800">
              Activity History ({filteredLogs.length})
            </h2>
            <p className="text-sm text-slate-500">
              Real-time database activity records
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-lg border px-3">
              <Search size={18} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search logs..."
                className="w-full py-2 text-sm outline-none sm:w-44"
              />
            </div>

            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              className="rounded-lg border px-3 py-2 text-sm outline-none bg-white"
            >
              <option value="All">All Modules</option>
              <option value="Users">Users</option>
              <option value="Projects">Projects</option>
              <option value="Support Tickets">Support Tickets</option>
              <option value="Messages">Messages</option>
              <option value="Permissions">Permissions</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Loading audit logs...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Actor</th>
                  <th className="p-4">Action</th>
                  <th className="p-4">Module</th>
                  <th className="p-4">Date &amp; Time</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="border-t hover:bg-slate-50">
                    <td className="p-4 text-sm font-semibold text-slate-800">
                      {log.user}
                    </td>
                    <td className="p-4 text-sm text-slate-700">{log.action}</td>
                    <td className="p-4 text-xs font-semibold text-blue-700">
                      {log.module}
                    </td>
                    <td className="p-4 text-xs text-slate-500">{log.date}</td>
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          log.status === "Success"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500">
                      No audit logs found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerAuditLogs;
