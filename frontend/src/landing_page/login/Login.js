import axios from "axios";
import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
require('dotenv').config()
function Login() {
  let [loginData, setLoginData] = useState("");
  let [loginPassword, setLoginPassword] = useState("");

  let handleLoginData = (event) => {
    console.log(event.target.value);
    setLoginData(event.target.value);
  };

  let handleLoginPassword = (event) => {
    console.log(event.target.value);
    setLoginPassword(event.target.value);
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const data = await axios.post(`${process.env.REACT_APP_API_URL}/login`, {
        username: loginData,
        password: loginPassword,
      });
      setLoginData('')
      setLoginPassword('')
      console.log(data);
      window.location.href = "http://localhost:3001"
    } catch (err) {
      alert(err.response?.data?.message || "login failed");
    }
    
  };
  return (
    <div
      className="container "
      style={{ marginTop: "9rem", marginBottom: "5rem" }}
    >
      <h2 className="text-center fw-bold text-primary mb-4">Login</h2>
      <form className="signup-form" onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input
          type="text"
          placeholder="Enter Username"
          value={loginData}
          onChange={handleLoginData}
          id="username"
          required
        ></input>

        <label htmlFor="password">Password</label>
        <input
          type="password"
          placeholder="Enter Password"
          value={loginPassword}
          onChange={handleLoginPassword}
          id="password"
          required
        ></input>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
