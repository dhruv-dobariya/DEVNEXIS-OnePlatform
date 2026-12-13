import { useEffect, useState } from "react";
import axios from "axios";
import { Bell, Check } from "lucide-react";

const API = "http://localhost:5000/api/notifications";

const Notifications = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API, { withCredentials: true });
      setItems(res.data?.notifications || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load notifications"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await axios.put(`${API}/${id}/read`, {}, { withCredentials: true });
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, isRead: true } : item))
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update notification"
      );
    }
  };

  const unreadCount = items.filter((item) => !item.isRead).length;
  const visibleItems =
    filter === "Unread" ? items.filter((item) => !item.isRead) : items;

  if (loading) {
    return <p className="p-4 text-slate-600">Loading notifications...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-600">
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}.`
              : "You are all caught up."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["All", "Unread"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                filter === tab
                  ? "bg-blue-700 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</p>
      )}

      {visibleItems.length === 0 ? (
        <div className="bg-white p-10 rounded-xl border border-slate-200 text-center text-sm text-slate-500">
          <Bell className="mx-auto text-slate-300 mb-2" size={36} />
          {filter === "Unread"
            ? "No unread notifications."
            : "No notifications to display."}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className={`p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                !item.isRead ? "bg-blue-50/50" : ""
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {!item.isRead && (
                    <span className="h-2 w-2 rounded-full bg-blue-600 shrink-0" />
                  )}
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <span className="text-xs text-slate-400">
                    •{" "}
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : "Recent"}
                  </span>
                </div>
                <p className="text-sm text-slate-600">{item.message}</p>
              </div>

              {!item.isRead && (
                <button
                  type="button"
                  onClick={() => markAsRead(item.id)}
                  className="inline-flex items-center gap-1 self-start sm:self-center text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-lg transition cursor-pointer shrink-0"
                >
                  <Check size={13} />
                  Mark as Read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
