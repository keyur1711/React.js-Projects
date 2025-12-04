import React, { useState } from 'react'
import login1 from './login1.png'
import { Link,useNavigate  } from 'react-router-dom'
import axios from "axios";
export default function Login1() {
    let navigate = useNavigate();

    const [user,setUser]=useState({email:'',password:''})

    const handleChange=(e)=>{
        setUser({...user, [e.target.name]: e.target.value}); 
    }

    const submitForm=(e)=>{
        e.preventDefault();
        const sendData ={
          
            email:user.email,
            password:user.password
        }
        console.log(sendData);
    
        axios.post('http://localhost/register-login-php-simple/login.php',sendData)
        
        .then((result)=>{
            if(result.data.status === '200'){
                window.localStorage.setItem('email', result.data.email);
                
                navigate(`/home`);
            }
        else{
            
            alert('Invalid User');
        }
        })
        }

  return (
    <>
    <img src={login1} alt="background" style={{position:"absolute",height:"100%",width:"100%"}}/>
        
    <div className="container mt-5 " style={{position:"absolute"}}>
        
        <div className="row mt-5">
            <div className="col-md-3">
                
            </div>    
            <div className="col-md-6 ">
                <form action=""  method='post' onSubmit={submitForm}>
                    <h1 className='text ' style={{fontFamily:'Diplomata SC',fontSize:"3vw",color:"GrayText"}}>Login</h1>
                    <table className='table mt-3 border'>
                        <tr>
                            {/* <td><h3 className='text_text ml-5'>Userame</h3></td> */}
                            <td><input type="text" className='form-control  border-dark ' placeholder='Enter Your email address' name='email' onChange={handleChange} value={user.email}/></td>
                            {/* {errors.email && <span className='text-danger'>{errors.email}</span> } */}
                        </tr>
                        <tr>
                            {/* <td><h3 className='text_text ml-5'>Password</h3></td> */}
                            <td><input type="password" placeholder='Enter Your Password' className='form-control border-dark' name='password'  onChange={handleChange} value={user.password}/></td>
                            {/* {errors.password && <span className='text-danger'>{errors.password}</span> } */}

                        </tr>
                        
                        <tr>
                            <td colSpan={2}>
                                {/* <input type="submit" className='btn btn-success btn-default w-100' style={{width:"100px"}} value="LOGIN"/> */}
                                <button type='submit'name="submit" className='btn btn-success btn-default w-100'>LOGIN</button> 
                                
                            </td>
                        </tr>
                    </table>
                    <center>
                        <Link to="/signup">Create Your New Account..</Link>
                    </center>
                </form>
            </div>
            <div className="col-md-3">
            </div>
        </div>    
    </div> 
   
    </>
  )
}
