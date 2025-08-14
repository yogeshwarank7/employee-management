import React from "react";
import AttendanceForm from "./AttendanceForm.jsx";

export default function UserDashboard({ user, onLogout }) {
  return (
    <div className="container">
      <h2>User Dashboard</h2>
      <div className="card">
        <h3>Welcome, {user.name}</h3>
        <p className="small">ID: {user.id} {user.email && <>• {user.email}</>}</p>
        <AttendanceForm username={user.name} userId={user.id} />
      </div>

      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}
