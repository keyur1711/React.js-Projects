import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <> 
    
     <nav className="navbar navbar-expand-lg navbar-dark" style={{backgroundColor:"#011d3b",fontFamily:"Sofia sans-serif",position:"relative"}}>
        <div className="container-fluid ml-5">
            <Link className="navbar-brand" to="#" title='This is Project Name'>Jack's MART</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ml-5">
                
                <li className="nav-item ml-5">
                <Link className="nav-link ml-5"  to="/home" title='This is Project Home'>Home</Link>
                </li>
                <li className="nav-item ml-5">
                <Link className="nav-link ml-5" to="/electronics" title='This is Electronics items page'>Electronics</Link>
                </li>
                <li className="nav-item ml-5">
                <Link className="nav-link ml-5" to="/grocery" title='This is Grocery items page'>Grocery</Link>
                </li>
                <li className="nav-item ml-5">
                <Link className="nav-link ml-5" to="/about" title='This is About-Us page'>About</Link>
                </li>
                <li className="nav-item ml-5">
                <Link className="nav-link ml-5" to="/form">Form</Link>
                </li>
                {/* <li className="nav-item">
                <Link className="nav-link  ml-5" aria-current="page" to="/">Login</Link>
                </li> */}
                {/* <li className="nav-item">
                <Link className="nav-link ml-5" to="/payment">Payment</Link>
                </li> */}

            
            </ul>
            
            </div>
        </div>
        <Link to="/">
        <div className='container-fluid ml-5'>
        <button className='btn btn-outline-success ml-5' style={{position:"relative"}}>LOGOUT</button>
        </div>
        </Link>
        </nav>
        
    </>
  )
}
