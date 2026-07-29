import React from 'react';
import Signup from "./signup/Signup.js"
import { Link } from 'react-router-dom';
function OpenAccount() {
    return ( 
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <h1 className='mb-4'>Open a Zerodha account</h1>
                <p className='mb-5'>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"15%", margin:"0 auto"}}><Link to="/Signup" style={{color:"white", textDecoration:"none"}}>Sign up for free</Link></button>
            </div>
        </div>
     );
}

export default OpenAccount;