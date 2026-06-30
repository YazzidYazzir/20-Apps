import React, { useState } from "react";
import "./Grade.css";

function Grade() {
  const [score, setScore] = useState("");

  function getGrade() {
    if (score === "") return "F";
    const numScore = Number(score);
    if (numScore >= 90) return "A";
    if (numScore >= 80) return "B";
    if (numScore >= 70) return "C";
    if (numScore >= 60) return "D";
    return "F";
  }

  const grade = getGrade();
  const gradeClass = `grade-${grade.toLowerCase()}`;

  return (
    <div className="grade-container">
      <h2 className="grade-title">Grade Calculator</h2>

      <input
        type="number"
        className="grade-input"
        placeholder="Enter Score (0-100)"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      <div className={`grade-result ${gradeClass}`}>
        <h3>Your Grade</h3>
        <div className="result-value">{grade}</div>
      </div>
    </div>
  );
}

export default Grade;