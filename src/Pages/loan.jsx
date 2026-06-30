import React, { useState } from "react";
import "./Loan.css";

export default function LoanManagement() {
  const [bankName, setBankName] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const [loans, setLoans] = useState([]);

  const [editId, setEditId] = useState(null);

  function addOrUpdateLoan() {
    if (!bankName || !description || !amount) return;

    if (editId) {

      const updated = loans.map((loan) =>
        loan.id === editId
          ? {
              ...loan,
              bankName,
              description,
              amount: Number(amount),
            }
          : loan
      );

      setLoans(updated);
      setEditId(null);
    } else {

      const newLoan = {
        id: Date.now(),
        bankName,
        description,
        amount: Number(amount),
      };

      setLoans([...loans, newLoan]);
    }

    setBankName("");
    setDescription("");
    setAmount("");
  }

  function deleteLoan(id) {
    setLoans(loans.filter((loan) => loan.id !== id));
  }

  function editLoan(loan) {
    setBankName(loan.bankName);
    setDescription(loan.description);
    setAmount(loan.amount);
    setEditId(loan.id);
  }

  return (
    <div className="loan-container">
      <h2 className="loan-title">Personal Loan Management</h2>


      <div className="loan-inputs">
        <input
          className="loan-input"
          placeholder="Bank Name"
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
        />

        <input
          className="loan-input"
          placeholder="Loan Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="loan-input"
          placeholder="Loan Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <button className="submit-btn" onClick={addOrUpdateLoan}>
        {editId ? "Update Loan" : "Add Loan"}
      </button>


      {loans.length === 0 ? (
        <div className="empty-state">No loans added yet</div>
      ) : (
        <table className="loan-table">
          <thead>
            <tr>
              <th>Bank</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan.id}>
                <td>{loan.bankName}</td>
                <td>{loan.description}</td>
                <td>${loan.amount.toLocaleString()}</td>
                <td className="action-buttons">
                  <button className="table-btn edit" onClick={() => editLoan(loan)}>
                    Edit
                  </button>
                  <button className="table-btn delete" onClick={() => deleteLoan(loan.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
