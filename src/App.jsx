import React, { useState } from 'react'
import { TypeAnimation } from 'react-type-animation';
import  './App.css'
import Calculator from './Pages/Calculator';
import BodyMassIndex from './Pages/BodyMassIndex';
import Age from './Pages/Age';
import Temperature from './Pages/tempature';
import Currency from './Pages/currency';
import Unit from './Pages/unitconver';
import Grade from './Pages/Grade';
import TodoList from './Pages/Todo';
import Counter from './Pages/Counter';
import Contacts from './Pages/contacts';
import Quiz from './Pages/quiz';
import Dashboard from './Pages/dashboard';
import Salary from './Pages/salary';
import Product from './Pages/product';
import WaterBill from './Pages/waterBill';
import Electricity from './Pages/electricity';
import Expense from './Pages/expense';
import Attendance from './Pages/attendance';
import Voting from './Pages/voting';
import Loan from './Pages/loan';


function App() {
  const[page, setpage]=useState("")

 
  return (  
   <div className='container'>
     <div className='left'>
     
       <h1>React Apps <br /> <hr />

         <TypeAnimation
          sequence={["Distance doesn't ",  3000,  "Matter !", 3000, "If you truly want it", 3000, "I'll make it someday ", 3000 ]}
          speed={50}
          repeat={Infinity}
          cursor={true}
      />


       </h1>
       <button onClick={()=>(setpage("Dashboard"))}>Dashboard</button>
       <button onClick={()=>(setpage("calculator"))}>Calculator</button>
       <button onClick={()=>(setpage("BodyMassIndex"))}>BMI</button>
       <button onClick={()=>(setpage("Age"))}>Age</button>
       <button onClick={()=>(setpage("Temperature"))}>Temperature</button>
       <button onClick={()=>(setpage("Currency"))}>Currency</button>
       <button onClick={()=>(setpage("TodoList"))}>Todo List</button>
       <button onClick={()=>(setpage("Counter"))}>Counter</button>
       <button onClick={()=>(setpage("Contacts"))}>Contacts</button>
       <button onClick={()=>(setpage("Quiz"))}>Quiz</button>
       
       <button onClick={()=>(setpage("Salary"))}>Salary</button>
       <button onClick={()=>(setpage("Product"))}>Product</button>
       <button onClick={()=>(setpage("WaterBill"))}>Water Bill</button>
       <button onClick={()=>(setpage("Electricity"))}>Electricity</button>
       <button onClick={()=>(setpage("Expense"))}>Expense</button>
       <button onClick={()=>(setpage("Attendance"))}>Attendance</button>
       <button onClick={()=>(setpage("Voting"))}>Voting</button>
       <button onClick={()=>(setpage("Loan"))}>Loan</button>
       <button onClick={()=>(setpage("Grade"))}>Grade</button>
       <button onClick={()=>(setpage("Unit"))}>Unit Converter</button>
    </div>

    <div className='right'>
    {page==="calculator" && <Calculator />}
    {page==="BodyMassIndex" && <BodyMassIndex />}
    {page==="Age" && <Age />}
    {page==="Temperature" && <Temperature />}
    {page==="Currency" && <Currency />}
    {page==="Unit" && <Unit />}
    {page==="Grade" && <Grade />}
    {page==="TodoList" && <TodoList />}
    {page==="Counter" && <Counter />}
    {page==="Contacts" && <Contacts />}
    {page==="Quiz" && <Quiz />}
    {page==="Dashboard" && <Dashboard />}
    {page==="Salary" && <Salary />}
    {page==="Product" && <Product />}
    {page==="WaterBill" && <WaterBill/>}
    {page==="Electricity" && <Electricity />}
    {page==="Expense" && <Expense />}
    {page==="Attendance" && <Attendance />}
    {page==="Voting" && <Voting />}
    {page==="Loan" && <Loan />}
    </div>
   
   
   </div>
  );
}

export default App;