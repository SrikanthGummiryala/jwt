import React from "react";
import axios from "axios";
import { useState } from "react";  

const Register = () => {
  const [data, setData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:5000/register", data)
      .then((res) => alert("Employee registered successfully"));
  };
  return (
    <div>
      <center>
        <form onSubmit={submitHandler}>
          <h3>Register</h3>
          <input
            type="text"
            onChange={changeHandler}
            name="name"
            placeholder="name"
          />{" "}
          <br />
          <input
            type="email"
            onChange={changeHandler}
            name="email"
            placeholder="email"
          />{" "}
          <br />
          <input
            type="password"
            onChange={changeHandler}
            name="password"
            placeholder="password  "
          />{" "}
          <br />
          <input type="submit" value="Register" /> <br />
        </form>
      </center>
    </div>
  );
};

export default Register;
