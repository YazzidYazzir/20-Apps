import React, { useState } from "react";
import './Todo.css';

function TodoList() {
  const [task, setTask] = useState("");
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  function add() {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const newData = [...data];
      newData[editIndex] = task;
      setData(newData);
      setEditIndex(null);
    } else {
      setData([...data, task]);
    }

    setTask("");
  }

  function deleted(index) {
    const newData = data.filter((_, i) => i !== index);
    setData(newData);
  }

  function edit(index) {
    setTask(data[index]);
    setEditIndex(index);
  }

  return (
    <div className="todo-container">
      <h2 className="todo-title">Todo List</h2>

      <div className="todo-input-group">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="todo-add-btn" onClick={add}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul className="todo-list">
        {data.map((item, index) => (
          <li key={index} className="todo-item">
            <span className="todo-text">{item}</span>
            <div className="todo-actions">
              <button className="todo-btn edit" onClick={() => edit(index)}>Update</button>
              <button className="todo-btn delete" onClick={() => deleted(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;