import React, { useState } from "react";
import "./Salary.css";

export default function PayrollSlip() {
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [overtime, setOvertime] = useState("");
  const [allowances, setAllowances] = useState("");
  const [advance, setAdvance] = useState("");
  const [bankLoans, setBankLoans] = useState("");
  const [bills, setBills] = useState("");

  const [slip, setSlip] = useState(null);

  function calculateNetSalary() {
    const s = Number(salary || 0);
    const o = Number(overtime || 0);
    const a = Number(allowances || 0);
    const ad = Number(advance || 0);
    const bL = Number(bankLoans || 0);
    const bi = Number(bills || 0);

    const netSalary = s + o + a - (ad + bL + bi);

    setSlip({
      name: name || "N/A",
      salary: s,
      overtime: o,
      allowances: a,
      advance: ad,
      bankLoans: bL,
      bills: bi,
      netSalary,
    });
  }

  return (
    <div className="salary-container">
      <h2 className="salary-title">Payroll Slip</h2>

      
      <div className="salary-inputs">
        <input
          className="salary-input"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="salary-input"
          placeholder="Salary"
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <input
          className="salary-input"
          placeholder="Overtime"
          type="number"
          value={overtime}
          onChange={(e) => setOvertime(e.target.value)}
        />

        <input
          className="salary-input"
          placeholder="Allowances"
          type="number"
          value={allowances}
          onChange={(e) => setAllowances(e.target.value)}
        />

        <input
          className="salary-input"
          placeholder="Advance"
          type="number"
          value={advance}
          onChange={(e) => setAdvance(e.target.value)}
        />

        <input
          className="salary-input"
          placeholder="Bank Loans"
          type="number"
          value={bankLoans}
          onChange={(e) => setBankLoans(e.target.value)}
        />

        <input
          className="salary-input"
          placeholder="Bills"
          type="number"
          value={bills}
          onChange={(e) => setBills(e.target.value)}
        />
      </div>

      <button className="salary-calculate-btn" onClick={calculateNetSalary}>
        Calculate Net Salary
      </button>

    
      {slip && (
        <div className="salary-result">
          <h3>Payroll Slip: {slip.name}</h3>
          
          <div className="salary-row">
            <span className="salary-label">Basic Salary:</span>
            <span className="salary-value">${slip.salary}</span>
          </div>
          
          <div className="salary-row">
            <span className="salary-label">Overtime:</span>
            <span className="salary-value">+${slip.overtime}</span>
          </div>
          
          <div className="salary-row">
            <span className="salary-label">Allowances:</span>
            <span className="salary-value">+${slip.allowances}</span>
          </div>
          
          <div className="salary-row deduction">
            <span className="salary-label">Advance:</span>
            <span className="salary-value">-${slip.advance}</span>
          </div>
          
          <div className="salary-row deduction">
            <span className="salary-label">Bank Loans:</span>
            <span className="salary-value">-${slip.bankLoans}</span>
          </div>
          
          <div className="salary-row deduction">
            <span className="salary-label">Bills:</span>
            <span className="salary-value">-${slip.bills}</span>
          </div>
          
          <div className="salary-row total">
            <span className="salary-label">Net Salary:</span>
            <span className="salary-value">${slip.netSalary}</span>
          </div>

          <div className="salary-signatures">
            <div className="signature-item">
              <div className="signature-line"></div>
              <span className="signature-label">Employee Signature</span>
            </div>
            <div className="signature-item">
              <div className="signature-line"></div>
              <span className="signature-label">HR Signature</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}