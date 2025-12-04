import React from 'react'
import { Link } from 'react-router-dom'
import mobile from './mobile.png'
import watch  from './watch.png'
import headphone from './headphone.png'
import speaker from './speaker.png'
import facebook from './facebook.png'
import twitter from './twitter.png'
import linkdin from './linkdin.png'
import instagram from './instagram.png'
import Navbar from './Navbar'
export default function Kids() {
  return (
    <>
    <Navbar/>
     <div className="container">      
        <div className="container-fuid" style={{backgroundColor:"GrayText",height:"400px",width:"100%",position:"absolute"}}>
          <span className='text text-light' style={{position:"absolute",top:"50px",fontSize:"3vw",fontWeight:"bolder",left:"50px"}}>END SEASON <br />IPHONE <br /> 14 PRO MAX</span>

          <span className='text text-light' style={{position:"absolute",top:"270px",left:"50px"}}>
              LAST CALL FOR UP TO ONLY<h1>1,00,000 rs.</h1> <Link to="/payment"> <button className='btn btn-outline-light btn-block'>Buy Now</button></Link>   
          </span>

          <img src={mobile} alt="" style={{height:"400px",width:"100%"}}/>
        </div>      
     </div>

      <span className='text font-effect-outline' style={{position:"absolute",marginTop:"430px",fontSize:"3vw",fontWeight:"bolder",fontFamily:"cursive"}}>
      &nbsp;&nbsp;“Unlock the door to your dreams with our exclusive products.”
      </span>

     <div className="container-fluid" style={{position:"absolute",marginTop:"500px"}}>
      <div className="row">
        <div className="col-md-4">
        <div className="container-fluid" style={{backgroundColor:"wheat",borderRadius:"10px",height:"250px",width:"100%",marginTop:"50px"}}>
            <h3 className="text text-dark" style={{position:"absolute",marginTop:"50px"}}>Green Lion <br /> Active Pro <br /> Smart Watch</h3>
            <img src={speaker} alt="" style={{height:"200px",width:"200px",float:"right",marginTop:"40px"}}/>
            <Link to="/payment">
            <button className='btn btn-outline-danger' style={{position:"absolute",marginTop:"200px"}}>Add To Cart</button>
            </Link>          </div>
        </div>
        
        <div className="col-md-4">
          
          <div className="container-fluid" style={{backgroundColor:"wheat",borderRadius:"10px",height:"250px",width:"100%",marginTop:"50px"}}>
            <h3 className="text text-dark" style={{position:"absolute",marginTop:"50px"}}>Green Lion <br /> Active Pro <br /> Smart Watch</h3>
            <img src={watch} alt="" style={{height:"200px",width:"200px",float:"right",marginTop:"40px"}}/>
            <Link to="/payment">
            <button className='btn btn-outline-danger' style={{position:"absolute",marginTop:"200px"}}>Add To Cart</button>
            </Link>          </div>

        </div>
        
        <div className="col-md-4">
        <div className="container-fluid" style={{backgroundColor:"wheat",borderRadius:"10px",height:"250px",width:"100%",marginTop:"50px"}}>
            <h3 className="text text-dark" style={{position:"absolute",marginTop:"50px"}}>Green Lion <br /> Active Pro <br /> Smart Watch</h3>
            <img src={headphone} alt="" style={{height:"200px",width:"200px",float:"right",marginTop:"40px"}}/>
            <Link to="/payment">
            <button className='btn btn-outline-danger' style={{position:"absolute",marginTop:"200px"}}>Add To Cart</button>
            </Link>          </div>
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
