import React from 'react';
import './App.css';
import Home from './components/Home';
import About from './components/About';
import Login from './components/Login';
import Signup from './components/Signup';
import Grocery from './components/Grocery'
import Electronics from './components/Electronics'
import Payment from './components/Payment'
import Form from './components/Form'

import {
  BrowserRouter as Router,
  Route,
  Routes
} from "react-router-dom";

function App() {
  return (
   <>
     <Router>
      <div className="container">
      <Routes>
          <Route exact path="/" element={<Login/>}/>
          
          <Route exact path="/about" element={<About/>}/>          
    
          <Route exact path='/signup' element={<Signup/>}/>

          <Route exact path="/home" element={<Home/>}/> 
          <Route exact path="/grocery" element={<Grocery/>}/> 
          <Route exact path="/electronics" element={<Electronics/>}/>
          <Route exact path="/payment" element={<Payment/>}/> 
          <Route exact path="/form" element={<Form/>}/> 
        
        </Routes>
        </div>
      </Router> 
   </>
  );
}

export default App;
