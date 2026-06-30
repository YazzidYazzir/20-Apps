import React, { useState } from 'react'
import './Calculator.css';

function Calculator() {
    const[number1, setNumber1]=useState("")
    const[number2, setNumber2]=useState("")
    const[result, setResult]=useState("")

    function Add(){
        setResult(Number (number1)+ Number (number2))
    }
    function Minus(){
       setResult(Number (number1) - Number (number2))
    }
     function Multi(){
       setResult(Number (number1) * Number (number2))
    }
     function divide(){
       setResult(Number (number1) / Number (number2))
    }
    return (  
        <div className="calculator-container">
            <h2 className="calculator-title">Calculator</h2>
            <div className="calculator-inputs">
                
                <input   type="number"  className="calculator-input"  placeholder="Number 1" value={number1}  onChange={(e)=>setNumber1(e.target.value)}/>
                <input   type="number"  className="calculator-input"  placeholder="Number 2"  value={number2}  onChange={(e)=>setNumber2(e.target.value)} />

            </div>

            <div className="calculator-buttons">
                <button className="calculator-btn" onClick={Add}>+</button>
                <button className="calculator-btn" onClick={Minus}>-</button>
                <button className="calculator-btn" onClick={Multi}>*</button>
                <button className="calculator-btn" onClick={divide}>÷</button>
            </div>

            <div className="calculator-result">
                <h3>Result</h3>
                <div className="result-value">{result}</div>
            </div>
        </div>
    );
}

export default Calculator
