import { useEffect, useState } from "react";
import axios from "axios";

const OwnerMessages = () => {
  const [messages, setMessages] = useState([]);
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadMessages = async () => {
    try {
      setError("");

      const res = await axios.get(
        "http://localhost:5000/api/messages/owner",
        { withCredentials: true }
      );

      setMessages(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();

    try {
      setSending(true);
      setError("");
      setSuccess("");

      await axios.post(
        "http://localhost:5000/api/messages/owner",
        { subject, content },
        { withCredentials: true }
      );

      setSubject("");
      setContent("");
      setSuccess("Message sent successfully.");

      await loadMessages();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to send message");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold text-gray-800">Messages</h1>
      <p className="mb-6 mt-1 text-sm text-gray-500">
        Send messages to Admin and view replies.
      </p>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      {success && (
        <p className="mb-4 rounded-lg bg-green-50 p-3 text-green-700">
          {success}
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">
            Send Message to Admin
          </h2>

          <form onSubmit={handleSend} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter subject"
                maxLength={150}
                required
                className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your message..."
                rows="6"
                required
                className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={sending || !subject.trim() || !content.trim()}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">
            Sent Messages ({messages.length})
          </h2>

          {loading ? (
            <p>Loading messages...</p>
          ) : messages.length === 0 ? (
            <p className="text-sm text-gray-500">
              No messages sent yet.
            </p>
          ) : (
            <div className="max-h-[650px] space-y-4 overflow-y-auto">
              {messages.map((item) => (
                <div key={item.id} className="rounded-lg border p-4">
                  <h3 className="font-semibold">{item.subject}</h3>

                  <p className="mt-2 whitespace-pre-wrap text-sm text-gray-600">
                    {item.content}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>

                  <div className="mt-4 border-t pt-3">
                    <h4 className="mb-2 text-sm font-semibold">
                      Admin Replies ({item.replies?.length || 0})
                    </h4>

                    {item.replies?.length ? (
                      item.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="mb-2 rounded-lg bg-blue-50 p-3"
                        >
                          <p className="text-xs font-semibold text-blue-700">
                            {reply.sender.name}
                          </p>
                          <p className="mt-1 whitespace-pre-wrap text-sm text-gray-700">
                            {reply.content}
                          </p>
                          <p className="mt-2 text-xs text-gray-400">
                            {new Date(reply.createdAt).toLocaleString()}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">
                        Waiting for Admin reply.
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OwnerMessages;