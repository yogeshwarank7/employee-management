import React, { useEffect, useState } from "react";
import Login from "./components/Login.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import UserDashboard from "./components/UserDashboard.jsx";
import { bootstrap, getCurrentUser, setCurrentUser } from "./utils/storage.jsx";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    bootstrap(); // seed localStorage if empty
    const u = getCurrentUser();
    if (u) setUser(u);
  }, []);

  const handleLogin = (u) => {
    setCurrentUser(u);
    setUser(u);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return user.role === "admin" ? (
    <AdminDashboard onLogout={handleLogout} />
  ) : (
    <UserDashboard user={user} onLogout={handleLogout} />
  );
}
