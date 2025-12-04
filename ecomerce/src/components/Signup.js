import React, { useState } from "react";
import sign from "./sign.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup(props) {
  let navigate = useNavigate();
  const [data, setData] = useState({
    firstname: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    // console.log(data)
  };

  const submitForm = (e) => {
    e.preventDefault();
    const sendData = {
      firstname: data.firstname,
      email: data.email,
      password: data.password,
    };
    console.log(sendData);

    axios
      .post(
        "http://localhost/phpreact/register-login-php-simple/insert.php",
        sendData
      )
      .then((result) => {
        if (result.data.Status == "Invalid") {
          alert("Invalid User");
        } else {
          navigate("/");
        }
      });
  };
  return (
    <>
      <img
        src={sign}
        alt=""
        style={{ position: "absolute", height: "100%", width: "100%" }}
      />
      <div className="container-fluid" style={{ position: "absolute" }}>
        <div className="row">
          <div className="col-md-3"></div>
          <div className="col-md-6 ml-5 mt-5">
            <form action="" method="post" onSubmit={submitForm}>
              <center style={{ fontFamily: "Diplomata SC", fontSize: "3vw" }}>
                Register Form
              </center>
              <table className="table table-hover border border-light  ml-3 mt-5">
                <tr>
                  <td>
                    <h3 className="text_text">Name</h3>
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control  border-dark"
                      placeholder="Keyur"
                      name="firstname"
                      onChange={handleChange}
                      value={data.firstname}
                    />
                  </td>
                  {/* {errors.name && <span className='text-danger'>{errors.name}</span> } */}
                </tr>

                <tr>
                  <td>
                    <h3 className="text_text">Email</h3>
                  </td>
                  <td>
                    <input
                      type="email"
                      placeholder="keyur@gmail.com"
                      className="form-control border-dark"
                      name="email"
                      onChange={handleChange}
                      value={data.email}
                    />
                  </td>
                  {/* {errors.email && <span className='text-danger'>{errors.email}</span> } */}
                </tr>
                <tr>
                  <td>
                    <h3 className="text_text">Password</h3>
                  </td>
                  <td>
                    <input
                      type="password"
                      className="form-control  border-dark"
                      placeholder="Your Password Has been At-least 4 character"
                      name="password"
                      onChange={handleChange}
                      value={data.password}
                    />
                  </td>
                  {/* {errors.password && <span className='text-danger'>{errors.password}</span> } */}
                </tr>

                <tr>
                  <td colSpan={2}>
                    <input
                      type="submit"
                      className="btn btn-success w-100"
                      value="SUBMIT"
                      name="submit"
                    />

                    {/* <input type="reset" className='btn btn-danger ml-5'value="RESET"/> */}
                  </td>
                </tr>
              </table>
              <center>
                If You Are Already Login Then Click Here{" "}
                <Link to="/">Login</Link>
              </center>
            </form>
          </div>
          <div className="col-md-3"></div>
        </div>
      </div>
    </>
  );
}
