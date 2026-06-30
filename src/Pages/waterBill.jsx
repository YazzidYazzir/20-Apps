import React, { useState } from "react";
import "./WaterBill.css";

export default function EcoWaterCalculator() {
  const [customerName, setCustomerName] = useState("");
  const [units, setUnits] = useState("");

  const BASE_FEE = 15;
  const RATE_PER_UNIT = 0.35;
  const TAX_RATE = 0.1;

  const consumption = Number(units || 0);

  const usageCharge = consumption * RATE_PER_UNIT;
  const subTotal = BASE_FEE + usageCharge;
  const tax = subTotal * TAX_RATE;
  const total = subTotal + tax;

  const bill = {
    customerName: customerName || "N/A",
    units: consumption,
    baseFee: BASE_FEE,
    usageCharge,
    tax,
    total,
    remaining: 500 - total,
  };

  return (
    <div className="water-container">
      <h2 className="water-title">💧 EcoWater Calculator</h2>

      <div className="water-inputs">
        <input
          className="water-input"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <input
          className="water-input"
          placeholder="Water Consumed (Units)"
          type="number"
          value={units}
          onChange={(e) => setUnits(e.target.value)}
        />
      </div>

   
      <div className="water-result">
        <h3>Account Holder: {bill.customerName}</h3>
        
        <div className="water-row">
          <span className="water-label">Base Service Fee:</span>
          <span className="water-value">${bill.baseFee.toFixed(2)}</span>
        </div>
        
        <div className="water-row">
          <span className="water-label">Usage Charge ({bill.units} units):</span>
          <span className="water-value">${bill.usageCharge.toFixed(2)}</span>
        </div>
        
        <div className="water-row">
          <span className="water-label">Govt Tax (10%):</span>
          <span className="water-value">${bill.tax.toFixed(2)}</span>
        </div>
        
        <div className="water-row total">
          <span className="water-label">Total Bill:</span>
          <span className="water-value">${bill.total.toFixed(2)}</span>
        </div>
        
        <div className="water-row">
          <span className="water-label">Remaining Balance:</span>
          <span className="water-value remaining">${bill.remaining.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}