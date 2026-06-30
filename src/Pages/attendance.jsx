import React, { useState } from "react";
import "./Attendance.css";

function Attendance() {
  const studentsList = [
    "Yazzid Maha'Ud",
    "Cabdi yare",
    "Cilmi",
    "Xasan",
  ];

  const [students, setStudents] = useState(
    studentsList.map((name) => ({
      name,
      status: null, 
    }))
  );

  
  function markPresent(index) {
    const updated = [...students];
    updated[index].status = "present";
    setStudents(updated);
  }

  
  function markAbsent(index) {
    const updated = [...students];
    updated[index].status = "absent";
    setStudents(updated);
  }


  function reset() {
    setStudents(
      students.map((s) => ({ ...s, status: null }))
    );
  }

 
  const presentCount = students.filter(
    (s) => s.status === "present"
  ).length;

  const absentCount = students.filter(
    (s) => s.status === "absent"
  ).length;

  const rate =
    students.length === 0
      ? 0
      : Math.round((presentCount / students.length) * 100);

  return (
    <div className="attendance-container">
      <h2 className="attendance-title">Class Attendance</h2>

      <div className="stats">
        <div className="stat-item">
          <div className="stat-label">Present</div>
          <div className="stat-value">{presentCount}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Absent</div>
          <div className="stat-value">{absentCount}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Attendance</div>
          <div className="stat-value">{rate}%</div>
        </div>
      </div>

      <div className="student-list">
        {students.map((student, index) => (
          <div key={index} className="student-item">
            <div className="student-name">{student.name}</div>
            <div className="student-actions">
              <button
                className="action-btn present"
                onClick={() => markPresent(index)}
              >
                ✓ Present
              </button>
              <button
                className="action-btn absent"
                onClick={() => markAbsent(index)}
              >
                ✗ Absent
              </button>
              <span className={`status-badge ${student.status || "unmarked"}`}>
                {student.status === "present"
                  ? "Present"
                  : student.status === "absent"
                  ? "Absent"
                  : "Not marked"}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button className="reset-btn" onClick={reset}>
        Reset Roster Status
      </button>
    </div>
  );
}

export default Attendance;
