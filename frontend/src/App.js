import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./components/common/Dashboard";
import Login from "./components/login/Login";
import Signup from "./components/login/Signup";
import UserDashboard from "./components/user/UserDashboard";
import UserProfile from "./components/user/UserProfile";
import Graph from "./components/graph/Graph";
import ChatBot from "./components/user/ChatBot";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/graph" element={<Graph />} />
        <Route path="/chatbot" element={<ChatBot />} />

      </Routes>

    </Router>
  );
}

export default App;
