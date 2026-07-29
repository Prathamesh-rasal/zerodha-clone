import React from 'react';
import Signup from "../signup/Signup.js"
import { Link } from 'react-router-dom';
function Universe() {
    return ( 
        <div className='container'>
            <div className='row text-center'>
                <h1 className="p-3">The Zerodha Universe</h1>
                <p className=''>Extend your trading and investment experience even further with our partner platforms</p>
                
                <div className='col-4 mt-5'>
                    <a href='#' style={{textDecoration:'none'}}>
                        <img src='media/images/zerodhaFundhouse.png'  className='' style={{height:'3rem'}}/>  
                        <p className='text-black text-muted mt-3' style={{lineHeight:"1.4", fontSize:"0.8rem"}}>Our asset management venture <br/> that is creating simple and transparent index <br/> funds to help you save for your goals.</p>    
                    </a>              
                </div>                
                <div className='col-4 mt-5'>
                    <a href='#' style={{textDecoration:'none'}}>
                        <img src='media/images/sensibullLogo.svg'  className='' style={{height:'3rem'}}/> 
                        <p className='text-black text-muted mt-3' style={{lineHeight:"1.4", fontSize:"0.8rem"}}>Options trading platform that lets you <br/> create strategies, analyze positions, and examine <br/> data points like open interest, FII/DII, and more.</p>     
                    </a>              
                </div>
                <div className='col-4 mt-5'>
                    <a href='#' style={{textDecoration:'none'}}>
                        <img src='media/images/goldenpiLogo.png'  className='' style={{height:'3rem'}}/>    
                        <p className='text-black text-muted mt-3' style={{lineHeight:"1.4", fontSize:"0.8rem"}}> Investment research platform <br/> that offers detailed insights on stocks, <br/> sectors, supply chains, and more.</p>    
                    </a>            
                </div>  
                <div className='col-4 mt-5'>
                    <a href='#' style={{textDecoration:'none'}}>
                        <img src='media/images/streakLogo.png'  className='' style={{height:'3rem'}}/>    
                        <p className='text-black text-muted mt-3' style={{lineHeight:"1.4", fontSize:"0.8rem"}}> Systematic trading platform <br/>that allows you to create and backtest <br/> strategies without coding.</p>    
                    </a>            
                </div>
                <div className='col-4 mt-5'>
                    <a href='#' style={{textDecoration:'none'}}>
                        <img src='media/images/smallcaseLogo.png'  className='' style={{height:'3rem'}}/>    
                        <p className='text-black text-muted mt-3' style={{lineHeight:"1.4", fontSize:"0.8rem"}}> Thematic investing platform <br/> that helps you invest in diversified <br/> baskets of stocks on ETFs.</p>    
                    </a>            
                </div>
                <div className='col-4 mt-5'>
                    <a href='#' style={{textDecoration:'none'}}>
                        <img src='media/images/dittoLogo.png'  className='' style={{height:'3rem'}}/>    
                        <p className='text-black text-muted mt-3' style={{lineHeight:"1.4", fontSize:"0.8rem"}}> Personalized advice on life <br/> and health insurance. No spam <br/> and no mis-selling.</p>    
                    </a>            
                </div>
                    
                <button className='p-2 btn btn-primary fs-5 ' style={{width:"15%", margin:"5rem auto"}}><Link to="/Signup" style={{color:"white", textDecoration:"none"}}>Sign up for free</Link></button>



            </div>
        </div>
     );
}

export default Universe;