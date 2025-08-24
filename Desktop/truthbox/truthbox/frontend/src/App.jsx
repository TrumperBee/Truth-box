// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Profile from "./pages/Profile";  
import MessageForm from "./components/MessageForm";  
import MessageBubble from "./components/MessageBubble";  

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-white shadow p-4 flex gap-4">
          <Link to="/" className="font-semibold hover:text-blue-600">Home</Link>
          <Link to="/profile" className="font-semibold hover:text-blue-600">Profile</Link>
        </nav>

        {/* Pages */}
        <div className="p-6">
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <h1 className="text-2xl font-bold mb-4">Welcome to Truthbox 🔥</h1>
                  <MessageForm />
                  <div className="mt-6">
                    <MessageBubble text="This is a test message ✅" />
                  </div>
                </div>
              }
            />
            <Route path="/profile" element={<Profile />} />
            
            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
