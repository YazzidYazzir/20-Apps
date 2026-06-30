import React, { useState } from 'react'
import './Counter.css';


function Counter() {
    const[count, setcount]=useState(0)


    function add(){
        setcount(Number(count) + 1)
    }
  
    return ( 
        <div className="counter-container">
            <h2 className="counter-title">Counter</h2>
            <div className="counter-display">{count}</div>
            <div className="counter-buttons">
                <button className="counter-btn decrement" onClick={() => setcount(prev => Math.max(0, prev - 1))}>-</button>
                <button className="counter-btn" onClick={add}>+</button>
            </div>
        </div>
     );
}

export default Counter;