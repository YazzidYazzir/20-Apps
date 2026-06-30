import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [filter, setFilter] = useState("All");

  const product = [
    {
      Id: "ORD001",
      customer: "Muse",
      product: "Laptop",
      amount: "$45",
      status: "Completed",
    },
    {
      Id: "ORD002",
      customer: "Ahmed",
      product: "Phone",
      amount: "$120",
      status: "Pending",
    },
    {
      Id: "ORD003",
      customer: "Ali",
      product: "Mouse",
      amount: "$20",
      status: "Cancelled",
    },
    {
      Id: "ORD004",
      customer: "Ayan",
      product: "Keyboard",
      amount: "$35",
      status: "Completed",
    },
  ];

  const completedRevenue = product
    .filter((item) => item.status === "Completed")
    .reduce((total, item) => {
      return total + Number(item.amount.replace("$", ""));
    }, 0);

 
  const filteredProducts =
    filter === "All"
      ? product
      : product.filter((item) => item.status === filter);

  const totalOrders = product.length;

  const completedOrders = product.filter(
    (item) => item.status === "Completed"
  ).length;

  const pendingOrders = product.filter(
    (item) => item.status === "Pending"
  ).length;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Store Overview</h2>
        <p className="dashboard-subtitle">Real-time sales performance metrics</p>
      </div>

      
      <div className="dashboard-cards">
        <div className="dashboard-card card-total">
          <h3>Total Orders</h3>
          <h2>{totalOrders}</h2>
        </div>

        <div className="dashboard-card card-revenue">
          <h3>Completed Revenue</h3>
          <h2>${completedRevenue}</h2>
        </div>

        <div className="dashboard-card card-pending">
          <h3>Pending Orders</h3>
          <h2>{pendingOrders}</h2>
        </div>
      </div>

      <div className="dashboard-filter-section">
        <h4>Recent Transactions</h4>
        <select
          className="dashboard-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((item, index) => (
            <tr key={index}>
              <td>{item.Id}</td>
              <td>{item.customer}</td>
              <td>{item.product}</td>
              <td>{item.amount}</td>
              <td>
                <span className={`status-badge status-${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;