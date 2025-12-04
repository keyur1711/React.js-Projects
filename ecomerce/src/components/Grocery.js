import React from 'react'
import grocery from './grocery.png'
import tomato from './tomato.png'
import ghee from './ghee.png'
import aata from './aata.png'
import honey from './honey.png'
import facebook from './facebook.png'
import twitter from './twitter.png'
import linkdin from './linkdin.png'
import instagram from './instagram.png'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
export default function Contact() {
  return (
    <>
    <Navbar/>
    <div className="container">
      <img src={grocery} alt="" style={{position:"absolute",width:"100%",height:"400px"}}/>
      <span style={{position:"absolute",marginTop:"50px",marginLeft:"100px",fontSize:"4vw"}}>Fresh And Organic</span> <br /><span  style={{position:"absolute",marginTop:"140px",marginLeft:"100px",fontSize:"5vw",fontWeight:"bolder",color:"darkblue"}}>Your Daily Need <br />Products... </span>
    </div> 

    <div className="container-fluid" style={{position:"absolute",marginTop:"450px"}}>
      <div className="row">
        <div className="col-md-3">
        <div className="container-fluid" style={{backgroundColor:"wheat",borderRadius:"10px",height:"250px",width:"100%",marginTop:"50px"}}>
            <h3 className="text text-dark" style={{position:"absolute",marginTop:"50px"}}>Green Lion <br /> Active Pro <br /> Smart Watch</h3>
            <img src={aata} alt="" style={{height:"150px",width:"150px",float:"right",marginTop:"40px"}}/>
            <Link to="/payment">
            <button className='btn btn-outline-danger' style={{position:"absolute",marginTop:"200px"}}>Add To Cart</button>
            </Link>          </div>
        </div>
        
        <div className="col-md-3">
          
          <div className="container-fluid" style={{backgroundColor:"wheat",borderRadius:"10px",height:"250px",width:"100%",marginTop:"50px"}}>
            <h3 className="text text-dark" style={{position:"absolute",marginTop:"50px"}}>Green Lion <br /> Active Pro <br /> Smart Watch</h3>
            <img src={tomato} alt="" style={{height:"150px",width:"150px",float:"right",marginTop:"40px"}}/>
            <Link to="/payment">
            <button className='btn btn-outline-danger' style={{position:"absolute",marginTop:"200px"}}>Add To Cart</button>
            </Link>          </div>

        </div>
        
        <div className="col-md-3">
        <div className="container-fluid" style={{backgroundColor:"wheat",borderRadius:"10px",height:"250px",width:"100%",marginTop:"50px"}}>
            <h3 className="text text-dark" style={{position:"absolute",marginTop:"50px"}}>Green Lion <br /> Active Pro <br /> Smart Watch</h3>
            <img src={honey} alt="" style={{height:"150px",width:"150px",float:"right",marginTop:"40px"}}/>
            <Link to="/payment">
            <button className='btn btn-outline-danger' style={{position:"absolute",marginTop:"200px"}}>Add To Cart</button>
            </Link>          </div>
        </div>
        <div className="col-md-3">
        <div className="container-fluid" style={{backgroundColor:"wheat",borderRadius:"10px",height:"250px",width:"100%",marginTop:"50px"}}>
            <h3 className="text text-dark" style={{position:"absolute",marginTop:"50px"}}>Green Lion <br /> Active Pro <br /> Smart Watch</h3>
            <img src={ghee} alt="" style={{height:"150px",width:"150px",float:"right",marginTop:"40px"}}/>
            <Link to="/payment">
            <button className='btn btn-outline-danger' style={{position:"absolute",marginTop:"200px"}}>Add To Cart</button>
            </Link>
          </div>
        </div>
      </div>
      <div className=" footer" style={{position:"absolute",backgroundColor:"black",height:"150px",width:"100%",marginTop:"100px"}}>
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
     </div>
    </>
  )
}
