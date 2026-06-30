import React, { useState } from "react";
import "./Expense.css";

export default function BudgetTracker() {
  const [budgetCategory, setBudgetCategory] = useState("");
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [budgets, setBudgets] = useState([]);

  const [expenseCategory, setExpenseCategory] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

 
  const [budgetErrors, setBudgetErrors] = useState([]);
  const [expenseErrors, setExpenseErrors] = useState([]);

  function addBudget() {
    const errors = [];

    if (!budgetCategory.trim())
      errors.push("Budget Category is required");

    if (!monthlyBudget || Number(monthlyBudget) <= 0)
      errors.push("Monthly Budget must be greater than 0");

    setBudgetErrors(errors);

    if (errors.length > 0) return;

    const newBudget = {
      category: budgetCategory,
      budget: Number(monthlyBudget),
    };

    setBudgets([...budgets, newBudget]);

    setBudgetCategory("");
    setMonthlyBudget("");
    setBudgetErrors([]);
  }

 
  function addExpense() {
    const errors = [];

    if (!expenseDate)
      errors.push("Expense date is required");

    if (!expenseCategory)
      errors.push("Expense category is required");

    if (!remarks.trim())
      errors.push("Remarks is required");

    if (!amount || Number(amount) <= 0)
      errors.push("Expense amount must be greater than 0");

    setExpenseErrors(errors);

    if (errors.length > 0) return;

    const newExpense = {
      date: expenseDate,
      category: expenseCategory,
      remarks,
      amount: Number(amount),
    };

    setExpenses([...expenses, newExpense]);

    setExpenseCategory("");
    setExpenseDate("");
    setRemarks("");
    setAmount("");
    setExpenseErrors([]);
  }


  const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0);
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = totalBudget - totalExpense;

  function getCategoryBudget(cat) {
    return budgets
      .filter((b) => b.category === cat)
      .reduce((sum, b) => sum + b.budget, 0);
  }

  function getCategoryExpense(cat) {
    return expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0);
  }

  const categories = [
    ...new Set([
      ...budgets.map((b) => b.category),
      ...expenses.map((e) => e.category),
    ]),
  ];

  return (
    <div className="expense-container">
      <h2 className="expense-title">Budget Planning</h2>

      <div className="section">
        <h3 className="section-title">Budget Category</h3>
       
        {budgetErrors.length > 0 && (
          <div className="error-box">
            <h4>Budget Errors</h4>
            <ul>
              {budgetErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="input-group">
          <input
            className="expense-input"
            placeholder="Category"
            value={budgetCategory}
            onChange={(e) => setBudgetCategory(e.target.value)}
          />

          <input
            className="expense-input"
            placeholder="Monthly Budget"
            type="number"
            value={monthlyBudget}
            onChange={(e) => setMonthlyBudget(e.target.value)}
          />

          <button className="add-btn" onClick={addBudget}>Add Budget</button>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Expense Entry</h3>
       
        {expenseErrors.length > 0 && (
          <div className="error-box">
            <h4>Expense Errors</h4>
            <ul>
              {expenseErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="input-group">
          <input
            className="expense-input"
            type="date"
            value={expenseDate}
            onChange={(e) => setExpenseDate(e.target.value)}
          />

          <select
            className="expense-select"
            value={expenseCategory}
            onChange={(e) => setExpenseCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            {budgets.map((b, i) => (
              <option key={i} value={b.category}>
                {b.category}
              </option>
            ))}
          </select>

          <input
            className="expense-input"
            placeholder="Remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />

          <input
            className="expense-input"
            placeholder="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button className="add-btn" onClick={addExpense}>Add Expense</button>
        </div>
      </div>

   
      <div className="section">
        <h3 className="section-title">Financial Summary</h3>
        <div className="summary">
          <div className="summary-item">
            <div className="summary-label">Total Budget</div>
            <div className="summary-value">${totalBudget}</div>
          </div>
          <div className="summary-item">
            <div className="summary-label">Total Expense</div>
            <div className="summary-value">${totalExpense}</div>
          </div>
          <div className="summary-item">
            <div className="summary-label">Remaining</div>
            <div className="summary-value">${remaining}</div>
          </div>
        </div>
      </div>

      
      <div className="section">
        <h3 className="section-title">Budget Performance</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Budget</th>
              <th>Spent</th>
              <th>Balance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, i) => {
              const budget = getCategoryBudget(cat);
              const spent = getCategoryExpense(cat);
              const balance = budget - spent;

              return (
                <tr key={i}>
                  <td>{cat}</td>
                  <td>${budget}</td>
                  <td>${spent}</td>
                  <td>${balance}</td>
                  <td className={balance >= 0 ? "status-ok" : "status-over"}>
                    {balance >= 0 ? "OK" : "Over"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="section">
        <h3 className="section-title">Expense Transactions</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Remarks</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e, i) => (
              <tr key={i}>
                <td>{e.date}</td>
                <td>{e.category}</td>
                <td>{e.remarks}</td>
                <td>${e.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
