import { useEffect, useState } from "react";
import axios from "axios";
import { Ticket, Pencil, X, Send, MessageSquare } from "lucide-react";

const API = "http://localhost:5000/api/tickets";

const priorityStyles = {
  high: "bg-red-100 text-red-700 border-red-300",
  medium: "bg-amber-100 text-amber-800 border-amber-300",
  low: "bg-sky-100 text-sky-800 border-sky-300",
};

const statusLabels = {
  open: "Open",
  in_progress: "In Progress",
  waiting_for_user: "Waiting for User",
  resolved: "Resolved",
  close: "Closed",
};

const statusStyles = {
  open: "bg-blue-100 text-blue-800 border-blue-300",
  in_progress: "bg-purple-100 text-purple-800 border-purple-300",
  waiting_for_user: "bg-amber-100 text-amber-800 border-amber-300",
  resolved: "bg-emerald-100 text-emerald-800 border-emerald-300",
  close: "bg-slate-100 text-slate-700 border-slate-300",
};

const AdminTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  // Modal state
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [priority, setPriority] = useState("medium");
  const [status, setStatus] = useState("open");
  const [replyMessage, setReplyMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API, { withCredentials: true });
      setTickets(res.data?.tickets || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleOpenEdit = (ticket) => {
    setSelectedTicket(ticket);
    setPriority(ticket.priority || "medium");
    setStatus(ticket.status || "open");
    setReplyMessage("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!selectedTicket) return;

    try {
      setSaving(true);
      setError("");

      // 1. Update priority & status
      await axios.patch(
        `${API}/${selectedTicket.id}`,
        { priority, status },
        { withCredentials: true }
      );

      // 2. If Admin wrote a reply message, send it too
      if (replyMessage.trim()) {
        await axios.post(
          `${API}/${selectedTicket.id}/reply`,
          { message: replyMessage.trim() },
          { withCredentials: true }
        );
      }

      setSelectedTicket(null);
      setReplyMessage("");
      await fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update ticket");
    } finally {
      setSaving(false);
    }
  };

  const displayedTickets =
    filter === "All"
      ? tickets
      : tickets.filter((t) => t.status === filter);

  if (loading) {
    return <p className="p-4 text-slate-600">Loading tickets...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Tickets</h1>
          <p className="text-sm text-slate-500 mt-1">
            Review user support tickets, update priority/status, and send replies.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { key: "All", label: "All" },
            { key: "open", label: "Open" },
            { key: "in_progress", label: "In Progress" },
            { key: "waiting_for_user", label: "Waiting for User" },
            { key: "resolved", label: "Resolved" },
            { key: "close", label: "Closed" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                filter === tab.key
                  ? "bg-slate-900 text-white shadow-sm"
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

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="font-bold text-slate-800 text-base">
            All Submitted Tickets ({tickets.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">User</th>
                <th className="p-4">Subject &amp; Description</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {displayedTickets.map((ticket, index) => (
                <tr key={ticket.id} className="hover:bg-slate-50/60 transition">
                  <td className="p-4 font-bold text-slate-700">{index + 1}</td>

                  <td className="p-4">
                    <p className="font-semibold text-slate-800">
                      {ticket.user?.name || "User"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {ticket.user?.email || "—"}
                    </p>
                  </td>

                  <td className="p-4 max-w-xs">
                    <p className="font-semibold text-slate-900">
                      {ticket.subject}
                    </p>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                      {ticket.description}
                    </p>
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase ${
                        priorityStyles[ticket.priority] ||
                        "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        statusStyles[ticket.status] ||
                        "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {statusLabels[ticket.status] || ticket.status}
                    </span>
                  </td>

                  <td className="p-4 text-slate-600 text-xs whitespace-nowrap">
                    {ticket.createdAt
                      ? new Date(ticket.createdAt).toLocaleDateString()
                      : "Recent"}
                  </td>

                  <td className="p-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(ticket)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded-lg text-xs font-semibold transition cursor-pointer"
                    >
                      <Pencil size={14} />
                      Reply / Update
                    </button>
                  </td>
                </tr>
              ))}

              {displayedTickets.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-10 text-center text-slate-500">
                    <Ticket className="mx-auto text-slate-300 mb-2" size={36} />
                    <p className="font-semibold text-slate-700">
                      No tickets found
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reply & Update Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                  Ticket #{selectedTicket.id}
                </span>
                <h3 className="font-bold text-lg text-slate-900 mt-1">
                  {selectedTicket.subject}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <p className="text-slate-500">
                From:{" "}
                <strong className="text-slate-800">
                  {selectedTicket.user?.name}
                </strong>{" "}
                ({selectedTicket.user?.email})
              </p>
              <p className="text-slate-700 whitespace-pre-wrap">
                {selectedTicket.description}
              </p>
            </div>

            {/* Existing Messages */}
            {selectedTicket.messages?.length > 0 && (
              <div className="space-y-2 max-h-40 overflow-y-auto">
                <p className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                  <MessageSquare size={13} /> Conversation History
                </p>
                {selectedTicket.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-2.5 rounded-xl text-xs border ${
                      msg.sender?.role === "ADMIN"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                        : "bg-blue-50 border-blue-200 text-blue-900"
                    }`}
                  >
                    <span className="font-semibold block mb-0.5">
                      {msg.sender?.role === "ADMIN"
                        ? "Admin"
                        : msg.sender?.name || "User"}
                    </span>
                    <p>{msg.message}</p>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="waiting_for_user">Waiting for User</option>
                    <option value="resolved">Resolved</option>
                    <option value="close">Closed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Reply / Solution Message (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Write your reply or solution for the user..."
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setSelectedTicket(null)}
                  className="px-4 py-2 border rounded-xl text-sm font-semibold text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-1.5 px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-sm font-semibold cursor-pointer"
                >
                  <Send size={14} />
                  {saving ? "Saving..." : "Save & Send"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTickets;
