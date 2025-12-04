import React from 'react'
import { Link } from 'react-router-dom';

function navbar() {
  return (
    <nav
      style={{ padding: "10px", background: "#282c34", color: "white" }}
    >
        <h2 style={{display:"inline",marginRight:"20px"}}>My Shope</h2>
        <Link to="/" style={{margin:"0 10px",color:"white"}}>Home</Link>
        <Link to="/products" style={{margin:"0 10px",color:"white"}}>Products</Link>
        <Link to="/cart" style={{margin:"0 10px",color:"white"}}>Cart</Link>
    </nav>
  );
}

export default navbar
