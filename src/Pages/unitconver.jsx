import React, { useState } from 'react'
import "./Unit.css";

function Unit() {

    const[unit, setunit]=useState("")

      const UnitConvertor =
    unit === "" ?  0: (Number(unit) * 1.60934);
    return ( 
        <div className="unit-container">
            <h2 className="unit-title">Unit (Miles to KM)</h2>
            <input 
                type="number" 
                className="unit-input" 
                placeholder="Enter Miles" 
                value={unit} 
                onChange={(e)=>setunit(e.target.value)}
            />

            <div className="unit-result">
                <h3>Kilometers</h3>
                <div className="result-value">{UnitConvertor.toFixed(2)} km</div>
            </div>
        </div>
     );
}

export default Unit;