import React  from  'react'
import about from './about.png'
import shipping from './shipping.png'
import retur from './return.png'
import money from './money.png'
import ownar from './ownar.jpg'
import Navbar from './Navbar'

export default function About() {
  
  return (
    <>
    <Navbar/>
    <img src={about} alt="aboutphoto" style={{position:"absolute",height:"100%",width:"100%"}}/>

    <center className='text text-dark' style={{position:"relative",fontFamily:"sans-serif",top:"10px"}}>
    <h1 className='about font-effect-fire'>Here Somthing About Our Jack's Mart</h1>

    <div className="container" style={{position:"absolute",marginTop:"50px"}}>
        <div className="row">
          <div className="col-md-4">
              <img className='img-fluid' src={shipping} alt="" style={{height:"60px"}}/>&nbsp;&nbsp;&nbsp;&nbsp;
              <span className='text'>WorldWide Shipping</span>
          </div>
          <div className="col-md-4">
          <img className='img-fluid' src={retur} alt="" style={{height:"60px"}}/>&nbsp;&nbsp;&nbsp;
              <span className='text'>Easy 30 Day Return</span>
          </div>
          <div className="col-md-4">
          <img className='img-fluid' src={money} alt="" style={{height:"60px"}}/>&nbsp;&nbsp;&nbsp;
              <span className='text'>Money Back Guarantee within 15 days</span>
          </div>
        </div> 
     </div>
    </center>

    <div className="container-fluid-img" style={{position:"absolute",marginTop:"500px"}}>
      <div className="row">
        <div className="col-md-6">
          <img className='img-fluid' src={ownar} alt="" style={{height:"400px",width:"800px"}}/>
        </div>
        <div className="col-md-6">
          <p>
            Jack’s Mart is a new online shopping website that offers the best quality products at affordable prices. We have been providing our customers with an
          </p>
        </div>
      </div>
    </div>
    
    </>
  )
}
