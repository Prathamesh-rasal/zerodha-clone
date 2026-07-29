import React from 'react';

function Hero() {
    return ( 
        <div className='container' >
            <div className='row text-center border-bottom' style={{marginTop:"5rem", paddingTop:"5rem", paddingBottom:"2.5rem"}}>
                <h1 className='fs-3'>Charges</h1>
                <p className='fs-5 mt-2 text-muted'>List of all charges and taxes</p>
            </div>
            
            <div className='row text-center text-muted' style={{marginTop:"7rem",marginBottom:"7rem"}}>
                <div className='col-4' >
                    <img src='media/images/pricing0.svg' style={{width:"60%"}}/>
                    <h2 className='mt-4'>Free equity delivery</h2>
                    <p className='mt-4'>All equity delivery investments (NSE, BSE),<br/>are absolutely free — ₹ 0 brokerage.</p>
                </div>

                <div className='col-4' style={{}}>
                    <img src='media/images/intradayTrades.svg' style={{width:"60%"}}/>
                    <h2 className='mt-4'>Intraday and F&O trades</h2>
                    <p className='mt-4'>Flat ₹ 20 or 0.03% (whichever is lower) per<br/>executed order on intraday trades across<br/>equity, currency, and commodity trades. Flat<br/>₹20 on all option trades.</p>
                </div>

                <div className='col-4' style={{}}>
                    <img src='media/images/pricing0.svg' style={{width:"60%"}}/>
                    <h2 className='mt-4'>Free direct MF</h2>
                    <p className='mt-4'>All direct mutual fund investments are<br/>absolutely free — ₹ 0 commissions & DP<br/>charges.</p>
                </div>
            </div>

            
        </div>
     );
}

export default Hero;