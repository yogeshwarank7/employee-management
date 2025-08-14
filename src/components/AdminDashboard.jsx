import React, { useEffect, useState } from "react";
import { getEmployees, removeEmployee } from "../utils/storage.jsx";
import AttendanceList from "./AttendanceList.jsx";

export default function AdminDashboard({ onLogout }) {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  const refresh = () => setEmployees(getEmployees());

  const del = (id) => {
    if (!confirm("Delete employee?")) return;
    removeEmployee(id);
    refresh();
  };

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <div className="card">
        <h3>Employees</h3>
        {employees.length === 0 ? (
          <p className="small">No employees</p>
        ) : (
          <table className="table">
            <thead>
              <tr><th>#</th><th>Name</th><th>Email</th><th></th></tr>
            </thead>
            <tbody>
              {employees.map((e, i) => (
                <tr key={e.id}>
                  <td>{i + 1}</td>
                  <td>{e.name}</td>
                  <td>{e.email || "—"}</td>
                  <td><button className="btn" onClick={() => del(e.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <AttendanceList />

      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}
