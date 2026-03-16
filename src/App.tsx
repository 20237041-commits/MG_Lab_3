import Controlled from './Pages/Controlled'
import UncontrolledForm from './Pages/UnControlled'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './Pages/Home';
import Contact from './Pages/Contact';
import Navigate from './Navigational';

function App() {

  return (
    <>
    <BrowserRouter>
    
    <Navigate/>


    <Routes>
      
      <Route path="/" element={<Home/>}/>
      <Route path="/home" element={<Home/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/controlled" element={<Controlled/>}/>


    </Routes>
    
    
    </BrowserRouter>
    </>
  )
}

export default App
