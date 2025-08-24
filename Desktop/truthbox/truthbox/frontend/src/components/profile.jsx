// frontend/src/components/Profile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = ({ username }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch messages for this user
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/messages/${username}`);
        setMessages(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchMessages();
  }, [username]);

  // Copy link to clipboard
  const copyLink = () => {
    const link = `${window.location.origin}/send/${username}`;
    navigator.clipboard.writeText(link);
    alert("Link copied: " + link);
  };

  if (loading) return <p className="text-center mt-4">Loading messages...</p>;

  return (
    <div className="max-w-lg mx-auto mt-8 p-4 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold text-center mb-4">{username}'s TruthBox 📩</h2>

      {/* Share link */}
      <div className="flex items-center justify-between mb-4 bg-gray-100 p-2 rounded">
        <span className="text-sm text-gray-600 truncate">
          {window.location.origin}/send/{username}
        </span>
        <button
          onClick={copyLink}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Copy
        </button>
      </div>

      {/* Messages list */}
      {messages.length === 0 ? (
        <p className="text-gray-500 text-center">No messages yet...</p>
      ) : (
        <div className="space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className="p-3 border rounded bg-gray-50">
              <p>{msg.text}</p>
              <span className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;
