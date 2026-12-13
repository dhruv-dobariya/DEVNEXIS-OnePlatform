import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Ticket, Calendar, X, Send, MessageSquare } from "lucide-react";

const API = "http://localhost:5000/api/tickets";

const priorityStyles = {
  high: "bg-red-100 text-red-700 border-red-300",
  medium: "bg-amber-100 text-amber-800 border-amber-300",
  low: "bg-sky-100 text-sky-800 border-sky-300",
};

const statusLabels = {
  open: "Open",
  in_progress: "In Progress",
  waiting_for_user: "Waiting for You",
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

const SupportTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  // Create Ticket Modal State
  const [showModal, setShowModal] = useState(false);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [saving, setSaving] = useState(false);

  // Reply state per ticket
  const [replyText, setReplyText] = useState({});
  const [replyingId, setReplyingId] = useState(null);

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

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    try {
      setSaving(true);
      setError("");
      await axios.post(
        API,
        {
          subject: subject.trim(),
          description: description.trim(),
          priority,
        },
        { withCredentials: true }
      );
      setSubject("");
      setDescription("");
      setPriority("medium");
      setShowModal(false);
      await fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create ticket");
    } finally {
      setSaving(false);
    }
  };

  const handleSendReply = async (ticketId) => {
    const message = replyText[ticketId]?.trim();
    if (!message) return;

    try {
      setReplyingId(ticketId);
      setError("");
      await axios.post(
        `${API}/${ticketId}/reply`,
        { message },
        { withCredentials: true }
      );
      setReplyText((prev) => ({ ...prev, [ticketId]: "" }));
      await fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send reply");
    } finally {
      setReplyingId(null);
    }
  };

  const displayedTickets =
    filter === "All"
      ? tickets
      : tickets.filter((t) => t.status === filter);

  if (loading) {
    return <p className="p-4 text-slate-600">Loading support tickets...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Support Tickets</h1>
          <p className="text-sm text-slate-500 mt-1">
            Report issues, request support, and view admin replies.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold px-5 py-2.5 rounded-xl transition shadow-sm cursor-pointer"
        >
          <Plus size={18} />
          Create Ticket
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: "All", label: "All" },
          { key: "open", label: "Open" },
          { key: "in_progress", label: "In Progress" },
          { key: "waiting_for_user", label: "Waiting for You" },
          { key: "resolved", label: "Resolved" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              filter === tab.key
                ? "bg-blue-700 text-white shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</p>
      )}

      {tickets.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center shadow-sm">
          <Ticket className="mx-auto text-slate-300 mb-3" size={48} />
          <h3 className="text-lg font-bold text-slate-800">
            No tickets submitted yet
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Click "Create Ticket" above to report a problem.
          </p>
        </div>
      ) : displayedTickets.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-sm text-slate-500">
          No tickets found with status "{statusLabels[filter] || filter}".
        </div>
      ) : (
        <div className="space-y-4">
          {displayedTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-lg">
                    Ticket #{ticket.id}
                  </span>

                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border uppercase ${
                      priorityStyles[ticket.priority] ||
                      "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {ticket.priority}
                  </span>

                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Calendar size={13} />
                    {ticket.createdAt
                      ? new Date(ticket.createdAt).toLocaleDateString()
                      : "Recent"}
                  </span>
                </div>

                <span
                  className={`text-xs font-semibold px-3 py-0.5 rounded-full border ${
                    statusStyles[ticket.status] ||
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {statusLabels[ticket.status] || ticket.status}
                </span>
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {ticket.subject}
                </h2>
                <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 mt-2">
                  {ticket.description}
                </p>
              </div>

              {/* Conversation Messages */}
              {ticket.messages?.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <MessageSquare size={13} /> Conversation
                  </p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {ticket.messages.map((msg) => {
                      const isAdminMsg = msg.sender?.role === "ADMIN";
                      return (
                        <div
                          key={msg.id}
                          className={`p-2.5 rounded-xl text-xs border ${
                            isAdminMsg
                              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                              : "bg-blue-50 border-blue-200 text-blue-900"
                          }`}
                        >
                          <div className="flex justify-between font-semibold mb-0.5">
                            <span>
                              {isAdminMsg
                                ? "Admin"
                                : msg.sender?.name || "You"}
                            </span>
                            <span className="text-[10px] opacity-70">
                              {new Date(msg.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p>{msg.message}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Reply Input */}
              {ticket.status !== "close" && (
                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    placeholder="Write a reply..."
                    value={replyText[ticket.id] || ""}
                    onChange={(e) =>
                      setReplyText((prev) => ({
                        ...prev,
                        [ticket.id]: e.target.value,
                      }))
                    }
                    className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <button
                    type="button"
                    disabled={replyingId === ticket.id}
                    onClick={() => handleSendReply(ticket.id)}
                    className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    <Send size={13} />
                    {replyingId === ticket.id ? "Sending..." : "Reply"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Create Ticket Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-900">
                Create Support Ticket
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Problem Subject *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cannot download project file"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Problem Description *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your issue in detail..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white rounded-xl text-sm font-semibold cursor-pointer"
                >
                  {saving ? "Submitting..." : "Submit Ticket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportTickets;
