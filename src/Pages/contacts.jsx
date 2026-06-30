import React, { useState } from "react";
import "./Contacts.css";

function Contacts() {
  const [name, setname] = useState("");
  const [phone, setphone] = useState("");
  const [data, setData] = useState([]);

  function add() {
    if (name.trim() === "" || phone.trim() === "") return;

    const newContact = {
      name,
      phone,
    };

    setData([...data, newContact]);

    setname("");
    setphone("");
  }
  function deleted(item){
    const newDelete= data.filter(( _,i)=> i !==item)
    setData(newDelete)

  }

  return (
    <div className="contacts-container">
      <h2 className="contacts-title">Contacts</h2>
      <div className="contacts-inputs">
        <input
          type="text"
          className="contacts-input"
          placeholder="Name"
          value={name}
          onChange={(e) => setname(e.target.value)}
        />

        <input
          type="text"
          className="contacts-input"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setphone(e.target.value)}
        />
      </div>

      <button className="contacts-add-btn" onClick={add}>Save Contact</button>

      <div className="contacts-list">
        {data.map((contact, index) => (
          <div key={index} className="contact-item">
            <div className="contact-info">
              <span className="contact-name">{contact.name}</span>
              <span className="contact-phone">{contact.phone}</span>
            </div>
            <button className="contact-delete-btn" onClick={()=>deleted(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Contacts;