import React from 'react'
import { Link } from 'react-router-dom'
import back from './back.png'
import facebook from './facebook.png'
import twitter from './twitter.png'
import linkdin from './linkdin.png'
import instagram from './instagram.png'
import Navbar from './Navbar'
export default function Home() {
  return (
   <>
   
   <Navbar/>
   
    <img className='img-fluid' src={back} alt="manphoto" style={{position:"absolute",height:"100%",width:"100%"}}/>
    
      
    <center className='container-fluid text text-black ' style={{position:"absolute",fontSize:"4vw",fontFamily:"sans-serif",top:"200px"}}>
    <h1 style={{fontSize:"5vw",fontFamily:"Nosifer"}}>Upto <span className='per'>70% </span>Off..</h1>
      <b style={{color:"darkblue",fontFamily:'Ewert'}}>SHOPE MORE</b><br/><i style={{fontFamily:"Nosifer"}}>SAVE MORE...</i>
    
    <div className='container-fluid' style={{position:"relative",height:"100px",width:"300px"}}>
    <button className='btn btn-outline-dark' style={{height:"40px",width:"200px"}}>SHOP NOW</button>
    </div>    
    </center>

    <div className="container-fluid footer" style={{position:"absolute",backgroundColor:"black",height:"200px",width:"100%",marginTop:"650px"}}>
    <center className="container-fluid" style={{marginTop:"50px",height:"50px",position:"relative"}}>
        <Link className='ml-5' to="https://www.facebook.com/" target='blank'>
        <img src={facebook} alt="" height={"50px"} />
        </Link>
        <Link className='ml-5' to="https://www.twitter.com/" target='blank'>
        <img src={twitter} alt="" height={"50px"} />
        </Link>
        <Link className='ml-5' to="https://in.linkedin.com/" target='blank'>
        <img src={linkdin} alt="" height={"50px"} />
        </Link>
        <Link className='ml-5' to="https://www.instagram.com/" target='blank'>
        <img src={instagram} alt="" height={"70px"} />
        </Link>
    </center>
    </div>



   </>
  )
}
