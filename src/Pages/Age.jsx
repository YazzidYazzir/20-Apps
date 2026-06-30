import React, { useState } from 'react'
import './Age.css';

function Age() {
    const[birthYear, setBirthYear]=useState("")
    const[result, setResult]=useState("")
    
   const currentYear = new Date().getFullYear();

    function calculate(){
        setResult(currentYear - Number(birthYear))
    }
  

    return ( 
        <div className="age-container">
            <h2 className="age-title">Age Calculator</h2>
            <div className="age-input-group">
                <input 
                    type="number" 
                    className="age-input" 
                    placeholder="Enter your birth year" 
                    value={birthYear} 
                    onChange={(e)=>setBirthYear(e.target.value)}  
                />
            </div>
            <button className="age-btn" onClick={calculate}>Calculate Age</button>
            {result && (
                <div className="age-result">
                    <h3>Your Age</h3>
                    <div className="result-value">{result} years</div>
                </div>
            )}
        </div>
     );
}

export default Age;