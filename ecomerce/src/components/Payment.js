import React from 'react'
import payment from './payment..png'

export default function Payment() {
  return (
    <>
    <div className="container">
        
            <img className='img-fluid' src={payment} alt=""  style={{position:"absolute",height:"900px",width:"100%"}}/>

            <h1 className='text text-light' style={{width:"300px",position:"absolute"}}>Payment Form</h1>

            <form className='form' action="" method='post' style={{position:"absolute",marginTop:"60px"}}>
                <table className='table border border-info text-light'>
                    <tr>
                        <td><h3>First Name:-</h3></td>
                        <td> <input type="text" name='txtpfname' className='form-control'/> </td>
                    </tr>
                    <tr>
                        <td><h3>Last Name:-</h3></td>
                        <td> <input type="text" name='txtplname' className='form-control'/> </td>
                    </tr>
                    <tr>
                        <td><h3>Email:-</h3></td>
                        <td> <input type="email" name='txtpemail' className='form-control'/> </td>
                    </tr>
                    <tr>
                        <td><h3>Address:-</h3></td>
                        <td> <textarea name="txtpaddress"  cols="25" rows="2" className='form-control'></textarea> </td>
                    </tr>
                    <tr>
                        <td><h3>Phone Number:-</h3></td>
                        <td> <input type="text" name='txtpnum' className='form-control'/> </td>
                    </tr>
                    
                    <tr>
                        <td><h3>Select Payment Method:- </h3> </td>
                        <td>
                            <input type="checkbox" name='chkcase' />Cash On Delivery <br />
                            <input type="checkbox" name='chkdebit' />Debit Card<br />
                            <input type="checkbox" name='chkpaytm' />Paytm<br />
                        </td>
                    </tr>
                    <tr>
                        <td><h3>Enter Card Number </h3></td>
                        <td> <input type="text" name='txtpcnum' placeholder='Enter Debit card number if select Debit card' className='form-control'/></td>
                    </tr> <br />
                    <tr>
                        <td colSpan={2}>
                            <input type="button" name="btnpsub" value={"SUBMIT"} className='btn btn-success'/>
                            <input type="button" name="btnpreset" value={"RESET"} className='btn btn-danger ml-5'/>
                        </td>
                    </tr>
                </table>
            </form>
           
        </div>    
    
    </>
  )
}
