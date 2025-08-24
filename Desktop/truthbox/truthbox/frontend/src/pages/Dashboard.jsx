import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, getMessages, deleteMessage } from "../api";

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch profile + messages on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login"); // redirect if no token
      return;
    }

    const fetchData = async () => {
      try {
        const profileRes = await getProfile();
        setProfile(profileRes);

        const messagesRes = await getMessages();
        setMessages(messagesRes);
      } catch (err) {
        console.error("Error loading dashboard:", err);
        setError("Failed to load data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Handle message deletion
  const handleDelete = async (id) => {
    try {
      await deleteMessage(id);
      setMessages(messages.filter((msg) => msg._id !== id));
    } catch (err) {
      console.error("Error deleting message:", err);
      alert("Failed to delete message. Try again.");
    }
  };

  if (loading) return <p>Loading your dashboard...</p>;

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome, {profile?.username} 🎉</h2>
      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>

      <h3>Your Messages</h3>
      {messages.length > 0 ? (
        <ul>
          {messages.map((msg) => (
            <li key={msg._id}>
              <strong>{msg.content}</strong> <br />
              <small>{new Date(msg.timestamp).toLocaleString()}</small>
              <button
                onClick={() => handleDelete(msg._id)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No messages yet.</p>
      )}

      <h3>Your Share Link</h3>
      <p>
        Share this link so friends can send you anonymous messages:
        <br />
        <a
          href={`http://localhost:5173/send/${profile?.username}`}
          target="_blank"
          rel="noreferrer"
        >
          {`http://localhost:5173/send/${profile?.username}`}
        </a>
      </p>
    </div>
  );
};

export default Dashboard;
