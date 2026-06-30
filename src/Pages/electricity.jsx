import React, { useState } from "react";
import "./Electricity.css";

export default function ElectricityBillCalculator() {
  const [customerName, setCustomerName] = useState("");
  const [previousReading, setPreviousReading] = useState("");
  const [currentReading, setCurrentReading] = useState("");
  const [unitRate, setUnitRate] = useState("");

  const [errors, setErrors] = useState([]);
  const [bill, setBill] = useState(null);

  function calculateBill() {
    const newErrors = [];

    const prev = Number(previousReading);
    const curr = Number(currentReading);
    const rate = Number(unitRate);

  
    if (!customerName.trim())
      newErrors.push("Customer name is required");

    if (previousReading === "")
      newErrors.push("Previous reading is required");

    if (currentReading === "")
      newErrors.push("Current reading is required");

    if (unitRate === "")
      newErrors.push("Unit rate is required");

    if (previousReading !== "" && isNaN(prev))
      newErrors.push("Previous reading must be a valid number");

    if (currentReading !== "" && isNaN(curr))
      newErrors.push("Current reading must be a valid number");

    if (unitRate !== "" && isNaN(rate))
      newErrors.push("Unit rate must be a valid number");

    if (prev > curr)
      newErrors.push("Current reading must be greater than previous reading");

    setErrors(newErrors);

    if (newErrors.length > 0) {
      setBill(null);
      return;
    }


    const units = curr - prev;
    const total = units * rate;

    setBill({
      customerName,
      previous: prev,
      current: curr,
      units,
      rate,
      total: total.toFixed(2),
    });
  }

  return (
    <div className="electricity-container">
      <h2 className="electricity-title">Electricity Bill Calculator</h2>

      {errors.length > 0 && (
        <div className="error-box">
          <h4>Validation Errors</h4>
          <ul>
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="electricity-inputs">
        <input
          className="electricity-input"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <input
          className="electricity-input"
          placeholder="Previous Reading"
          type="number"
          value={previousReading}
          onChange={(e) => setPreviousReading(e.target.value)}
        />

        <input
          className="electricity-input"
          placeholder="Current Reading"
          type="number"
          value={currentReading}
          onChange={(e) => setCurrentReading(e.target.value)}
        />

        <input
          className="electricity-input"
          placeholder="Unit Rate"
          type="number"
          value={unitRate}
          onChange={(e) => setUnitRate(e.target.value)}
        />
      </div>

      <button className="calculate-btn" onClick={calculateBill}>Calculate Bill</button>

      {bill && (
        <div className="electricity-result">
          <h3>Electricity Bill</h3>
          
          <div className="electricity-row">
            <span className="electricity-label">Customer:</span>
            <span className="electricity-value">{bill.customerName}</span>
          </div>
          
          <div className="electricity-row">
            <span className="electricity-label">Previous Reading:</span>
            <span className="electricity-value">{bill.previous}</span>
          </div>
          
          <div className="electricity-row">
            <span className="electricity-label">Current Reading:</span>
            <span className="electricity-value">{bill.current}</span>
          </div>
          
          <div className="electricity-row">
            <span className="electricity-label">Units Used:</span>
            <span className="electricity-value">{bill.units}</span>
          </div>
          
          <div className="electricity-row">
            <span className="electricity-label">Unit Rate:</span>
            <span className="electricity-value">{bill.rate}</span>
          </div>
          
          <div className="electricity-row total">
            <span className="electricity-label">Total Bill:</span>
            <span className="electricity-value">${bill.total}</span>
          </div>

          <div className="signature-section">
            <div className="signature-item">
              <div className="signature-line"></div>
              <span className="signature-label">Customer Signature</span>
            </div>
            <div className="signature-item">
              <div className="signature-line"></div>
              <span className="signature-label">Cashier Signature</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
