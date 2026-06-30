import React, { useState } from "react";
import "./Temperature.css";

function Temperature() {
  const [temp, setTemp] = useState("");

  const fahrenheit =
    temp === "" ? 32 : (Number(temp) * 9) / 5 + 32;

  return (
    <div className="temp-container">
      <h2 className="temp-title">Temperature Converter</h2>

      <input
        type="number"
        className="temp-input"
        value={temp}
        onChange={(e) => setTemp(e.target.value)}
        placeholder="Enter Celsius"
      />

      <div className="temp-result">
        <h3>Fahrenheit</h3>
        <div className="result-value">{fahrenheit.toFixed(1)}°F</div>
      </div>
    </div>
  );
}

export default Temperature;