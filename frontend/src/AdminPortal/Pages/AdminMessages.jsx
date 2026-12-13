import { useEffect, useState } from "react";
import axios from "axios";

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const loadMessages = async () => {
    try {
      setError("");

      const res = await axios.get(
        "http://localhost:5000/api/messages/admin",
        { withCredentials: true }
      );

      setMessages(res.data.data);

      if (selected) {
        const updated = res.data.data.find(
          (item) => item.id === selected.id
        );
        if (updated) setSelected(updated);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleReply = async (e) => {
    e.preventDefault();

    if (!reply.trim() || !selected) return;

    try {
      setSending(true);
      setError("");

      await axios.post(
        `http://localhost:5000/api/messages/admin/${selected.id}/reply`,
        { content: reply },
        { withCredentials: true }
      );

      setReply("");
      await loadMessages();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to send reply");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading messages...</div>;
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold text-gray-800">Messages</h1>
      <p className="mb-6 mt-1 text-sm text-gray-500">
        Messages received from Owner.
      </p>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-xl border bg-white p-4">
          <h2 className="mb-4 font-semibold">
            Inbox ({messages.length})
          </h2>

          {messages.length === 0 ? (
            <p className="text-sm text-gray-500">No messages yet.</p>
          ) : (
            messages.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelected(item)}
                className={`mb-3 w-full rounded-lg border p-3 text-left ${
                  selected?.id === item.id
                    ? "border-blue-500 bg-blue-50"
                    : "hover:bg-gray-50"
                }`}
              >
                <p className="font-semibold">{item.subject}</p>
                <p className="mt-1 text-xs text-gray-500">
                  From: {item.sender.name}
                </p>
                <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                  {item.content}
                </p>
              </button>
            ))
          )}
        </div>

        <div className="rounded-xl border bg-white p-5 lg:col-span-2">
          {!selected ? (
            <p className="py-20 text-center text-gray-500">
              Select a message to view.
            </p>
          ) : (
            <>
              <h2 className="text-lg font-semibold">
                {selected.subject}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                From: {selected.sender.name}
              </p>

              <div className="my-5 rounded-lg bg-gray-50 p-4">
                <p className="whitespace-pre-wrap">{selected.content}</p>
              </div>

              <h3 className="mb-3 font-semibold">Conversation</h3>

              <div className="mb-5 space-y-3">
                {selected.replies?.map((item) => (
                  <div key={item.id} className="rounded-lg border p-3">
                    <p className="mb-1 text-xs font-semibold text-blue-600">
                      {item.sender.name}
                    </p>
                    <p className="whitespace-pre-wrap text-sm">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleReply}>
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  rows="4"
                  placeholder="Write your reply..."
                  className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
                  required
                />

                <button
                  type="submit"
                  disabled={sending || !reply.trim()}
                  className="mt-3 rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {sending ? "Sending..." : "Send Reply"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;