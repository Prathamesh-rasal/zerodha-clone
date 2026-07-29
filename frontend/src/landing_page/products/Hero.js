import React from 'react';

function Hero() {
    return ( 
        <div className='cotainer' >
            <div className='row text-center border-bottom text-muted' style={{marginTop:"5.5rem", padding:"6.25rem"}}>
                <h2>Zerodha Products</h2>
                <h3 className='fs-4 mt-3'>Sleek, modern, and intuitive trading platforms</h3>
                <p className='mt-3'>Check out our <a href='#' style={{textDecoration:"none"}}>investment offerings <i class="fa-solid fa-arrow-right-long"></i></a> </p>
            </div>
        </div>
     );
}

export default Hero;