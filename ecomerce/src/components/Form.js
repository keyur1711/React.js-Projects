import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios';
import './form.css';
export default function Form() {

    const [user,setUser] = useState([]);

    const loasUsers = async () => {
        const result = await axios.post("http://localhost/register-login-php-simple/view1.php");
        setUser(result.data.phpresult);
        console.log(result.data.phpresult)
    }

    useEffect(() => {
        loasUsers();
    }, []);

  return (
    <>
      <div className="container">
        <form action="" method='post'>
            <table className='table-responsive table-striped table-hover table-bordered' cellPadding={2} cellSpacing={2}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>first_name</th>
                    <th>email</th>
                    <th>password</th>
                </tr>
            </thead>
            <tbody>
                {user.map((res)=> 
                <tr>
                    <td>1</td>
                    <td>{res.first_name}</td>
                    <td>{res.email}</td>
                    <td>{res.password}</td>
                </tr>
                )}
            </tbody>
            </table>
        </form>
      </div>
    </>
  )
}
