import React, { useState } from "react";
import { getAttendance, setAttendance } from "../utils/storage.jsx";

export default function AttendanceForm({ username, userId }) {
  const [status, setStatus] = useState("present");

  const mark = () => {
    const data = getAttendance();
    const today = new Date().toISOString().slice(0, 10);
    if (!data[today]) data[today] = {};
    data[today][userId] = status;
    setAttendance(data);
    alert("Marked " + status);
  };

  return (
    <div>
      <h4>Mark Attendance (today)</h4>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="present">Present</option>
        <option value="absent">Absent</option>
        <option value="leave">Leave</option>
      </select>
      <button className="btn" onClick={mark} style={{ marginTop: 8 }}>Mark</button>
    </div>
  );
}
