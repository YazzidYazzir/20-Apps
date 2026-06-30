import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import SlideBar from './Slidebar.jsx'
// import Calculaor from './Calculator.jsx'
// import BodyMassIndex from './BodyMassIndex.jsx'
// // import Age from './Age.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <App />
     {/* <Calculaor /> */}
     {/* <BodyMassIndex /> */}
     {/* <Age /> */}
  </StrictMode>,
)
