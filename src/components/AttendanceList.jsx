import React, { useEffect, useState } from "react";
import { getAttendance, getEmployees } from "../utils/storage.jsx";

export default function AttendanceList() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [view, setView] = useState({}); // map empId->status
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  useEffect(() => {
    const attendance = getAttendance();
    setView(attendance[date] || {});
  }, [date]);

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Attendance — <small className="small">{date}</small></h3>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      {employees.length === 0 ? <p className="small">No employees</p> : (
        <table className="table">
          <thead><tr><th>#</th><th>Name</th><th>Status</th></tr></thead>
          <tbody>
            {employees.map((e, i) => (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td>{e.name}</td>
                <td>{view[e.id] || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
