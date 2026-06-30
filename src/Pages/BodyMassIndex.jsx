import React, { useState } from 'react'
import './BodyMassIndex.css';

function BodyMassIndex() {
    const[weight, setWeight]=useState("")
    const[height, setHeight]=useState("")
    const[result, setResult]=useState(null)

    function calculate(){
        const weightNum = Number(weight);
        const heightNum = Number(height) / 100; 
        const bmi = weightNum / (heightNum * heightNum);
        setResult(bmi.toFixed(1));
    }

    function getCategory(bmi) {
        if (bmi < 18.5) return "Underweight";
        if (bmi < 25) return "Normal";
        if (bmi < 30) return "Overweight";
        return "Obese";
    }
 
    return (  
        <div className="bmi-container">
            <h2 className="bmi-title">BMI Calculator</h2>
            <div className="bmi-inputs">
                <div className="bmi-input-group">
                    <label className="bmi-input-label">Weight (kg)</label>
                    <input type="number" className="bmi-input"  placeholder="Enter your weight" value={weight} onChange={(e)=>setWeight(e.target.value)} />
                </div>
                <div className="bmi-input-group">
                    <label className="bmi-input-label">Height (cm)</label>
                    <input  type="number" className="bmi-input" placeholder="Enter your height" value={height}  onChange={(e)=>setHeight(e.target.value)}   />
                </div>
            </div>
            <button className="bmi-btn" onClick={calculate}>Calculate BMI</button>
            {result && (
                <div className="bmi-result">
                    <h3>Your BMI</h3>
                    <div className="result-value">{result}</div>
                    <div className="result-category">{getCategory(Number(result))}</div>
                </div>
            )}
        </div>
    );
}

export default BodyMassIndex;