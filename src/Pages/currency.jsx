import React, { useState } from 'react'
import "./Currency.css";

function Currency() {

    const[current, setcurrent]=useState("")

 
  const convertor =
    current === "" ? 0 : (Number(current) * 10000);

    return (  
        <div className="currency-container">
            <h2 className="currency-title">Currency (USD to SLSH)</h2>
            <input 
                type="number" 
                className="currency-input" 
                placeholder="Enter USD" 
                value={current} 
                onChange={(e)=>setcurrent(e.target.value)}
            />

            <div className="currency-result">
                <h3>SLSH</h3>
                <div className="result-value">{convertor.toLocaleString()}</div>
            </div>
        </div>
    );
}

export default Currency;