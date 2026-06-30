import React, { useState } from "react";
import "./Product.css";

function ProductOrder() {
  const menu = [
    { id: 1, name: "Burger", price: 50 },
    { id: 2, name: "Fries", price: 30 },
    { id: 3, name: "Soda", price: 20 },
    { id: 4, name: "Ice Cream", price: 40 },
  ];

  const [order, setOrder] = useState([]);


  function addToOrder(item) {
    const exist = order.find((o) => o.id === item.id);

    if (exist) {
      setOrder(
        order.map((o) =>
          o.id === item.id ? { ...o, qty: o.qty + 1 } : o
        )
      );
    } else {
      setOrder([...order, { ...item, qty: 1 }]);
    }
  }

  function increase(id) {
    setOrder(
      order.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }


  function decrease(id) {
    setOrder(
      order
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function clearOrder() {
    setOrder([]);
  }


  const total = order.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="product-container">
      
      <div className="product-section">
        <h2 className="product-title">Menu Items</h2>
        <div className="menu-grid">
          {menu.map((item) => (
            <div key={item.id} className="menu-item">
              <div className="menu-info">
                <span className="menu-name">{item.name}</span>
                <span className="menu-price">${item.price}</span>
              </div>
              <button className="add-btn" onClick={() => addToOrder(item)}>
                Add to Order
              </button>
            </div>
          ))}
        </div>
      </div>

  
      {order.length > 0 && (
        <div className="product-section">
          <h2 className="product-title">Current Order</h2>
          <div className="order-list">
            {order.map((item) => (
              <div key={item.id} className="order-item">
                <div className="order-details">
                  <span className="order-name">{item.name}</span>
                  <span className="order-price">${item.price} each</span>
                </div>
                <div className="qty-controls">
                  <button className="qty-btn decrease" onClick={() => decrease(item.id)}>-</button>
                  <span className="qty-value">{item.qty}</span>
                  <button className="qty-btn increase" onClick={() => increase(item.id)}>+</button>
                </div>
              </div>
            ))}
          </div>


          <div className="order-summary">
            <h3>Total Bill: ${total}</h3>
          </div>

          <button className="clear-btn" onClick={clearOrder}>Clear Order</button>
        </div>
      )}
    </div>
  );
}

export default ProductOrder;