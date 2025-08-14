import React, { useEffect, useState } from "react";
import { getEmployees, addEmployee } from "../utils/storage.jsx";

export default function Login({ onLogin }) {
  const [role, setRole] = useState("employee");
  const [employees, setEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  const submit = (e) => {
    e.preventDefault();

    // Admin login check
    if (role === "admin") {
      if (adminUser.trim().toLowerCase() === "yoki" && adminPass === "yogesh") {
        onLogin({ role: "admin", name: "Yoki", email: "yoki@gmail.com" });
      } else {
        alert("Invalid admin username or password");
      }
      return;
    }

    // Employee login
    let emp = null;
    if (selectedId) {
      emp = getEmployees().find((x) => String(x.id) === String(selectedId));
    } else if (name.trim()) {
      emp = addEmployee({ name: name.trim(), email: email.trim() });
    }
    if (!emp) return alert("Select an employee or enter a name to create one.");
    onLogin({ role: "employee", id: emp.id, name: emp.name, email: emp.email });
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 700, margin: "0 auto" }}>
        <h2>Login</h2>
        <form onSubmit={submit}>
          <label className="small">Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>

          {role === "employee" && (
            <>
              <label className="small">Select existing</label>
              <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                <option value="">— select —</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>

              <label className="small">Or add new employee</label>
              <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
              <input placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />
            </>
          )}

          {role === "admin" && (
            <>
              <label className="small">Admin Username</label>
              <input
                placeholder="Enter admin username"
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
              />

              <label className="small">Admin Password</label>
              <input
                type="password"
                placeholder="Enter admin password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
              />
            </>
          )}

          <button className="btn" type="submit" style={{ marginTop: 8 }}>
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
