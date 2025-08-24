// frontend/src/components/MessageList.jsx
import { useEffect, useState } from "react";
import MessageBubble from "./MessageBubble";

export default function MessageList({ userId }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMessages() {
      try {
        const res = await fetch(`http://localhost:5000/api/messages/${userId}`);
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.error("Error fetching messages:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMessages();
  }, [userId]);

  if (loading) {
    return <p className="text-gray-500 text-center">Loading messages...</p>;
  }

  if (messages.length === 0) {
    return <p className="text-gray-400 text-center">No messages yet 👀</p>;
  }

  return (
    <div className="space-y-4">
      {messages.map((msg) => (
        <MessageBubble key={msg._id} text={msg.text} createdAt={msg.createdAt} />
      ))}
    </div>
  );
}
