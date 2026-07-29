import React from "react";
import {useState} from 'react'
import {Link} from 'react-router-dom'
import OpenAccount from '../OpenAccount'
import axios, { all } from "axios";
require('dotenv').config()
function Signup() {
    let [userName, setUserName] = useState("")
    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")

    let handleUserName = (event) => {
        console.log(event.target.value)
        setUserName(event.target.value)
    }
    let handleEmail = (event) => {
        console.log(event.target.value)
        setEmail(event.target.value)
    }
    let handlePassword = (event) => {
        console.log(event.target.value)
        setPassword(event.target.value)
    }
    let handleSubmit = async(event) => {
        event.preventDefault()
        try{
            const data = await axios.post(`${process.env.REACT_APP_API_URL}/signup`,{
                username:userName,
                email : email,
                password : password
            })
            setEmail("")
            setPassword("")
            setUserName("")
            console.log(data)
            window.location.replace("http://localhost:3001");
        }catch(err){
            alert(err.response?.data?.message || "Signup failed");
        }
    }
  return (
    <div className="container text-muted" style={{marginTop:"10rem"}}>
        <div className="row text-center">
            <h3 style={{color:"#424242"}}>Open a free demat and trading account online</h3>
            <p className="mt-3 fs-5 mb-5">Start investing brokerage free and join a community of 1.6+ crore investors and traders</p>
        </div>
        <div className="row m-5">
            <div className="col-6 ">
                <img src="media/images/account_open.svg"></img>
            </div>
            <div className="col-6 ">
                <form className="signup-form" onSubmit={handleSubmit}>
                    <label htmlFor="username">Username</label>
                    <input type="text" placeholder="Enter Username" value={userName} onChange={handleUserName} id="username" required></input>

                    <label htmlFor="email">Email</label>
                    <input type="email" placeholder="Enter Email" value={email} onChange={handleEmail} id="email" required></input>

                    <label htmlFor="password">Password</label>
                    <input type="password" placeholder="Enter Password" value={password} onChange={handlePassword} id="password" required></input>

                    <button type="submit">SignUp</button>
                </form>
            </div>
        </div>
        <div className="signup-footer">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
        <div className="row ">
            <h4 className="text-center mt-5">Investment options with Zerodha demat account</h4>
            <div className="row  p-5 investment-container">
                <div className="col-6 investment">
                    <div className="me-4"><img src="media/images/stocks-acop.svg" style={{}}></img></div>
                    <div>
                        <h5>Stocks</h5>
                        <p>Invest in all exchange-listed securities</p>
                    </div>
                </div>
                <div className="col-6 investment">
                    <div className="me-4"><img src="media/images/mf-acop.svg" style={{}}></img></div>
                    <div>
                        <h5>Mutual funds</h5>
                        <p>Invest in commission-free direct mutual funds</p>
                    </div>
                </div>
                <div className="col-6 investment">
                    <div className="me-4"><img src="media/images/ipo-acop.svg" style={{}}></img></div>
                    <div>
                        <h5>IPO</h5>
                        <p>Apply to the latest IPOs instantly via UPI</p>
                    </div>
                </div>
                <div className="col-6 investment">
                    <div className="me-4"><img src="media/images/fo-acop.svg" style={{}}></img></div>
                    <div>
                        <h5>Futures & options</h5>
                        <p>Hedge and mitigate market risk through simplified F&O trading</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="center signup-explore mb-5">
            <button ><Link className="fs-5 btn btn-primary pt-2 pb-2 ps-3 pe-3" to="/Products" style={{color:"white", textDecoration:"none"}}>Explore Investments</Link></button>
        </div>
        <OpenAccount/>
    </div>
  );
}

export default Signup;
