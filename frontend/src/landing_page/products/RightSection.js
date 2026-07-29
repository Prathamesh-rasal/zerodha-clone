import React from 'react';

function RightSection({imageURL,productName,productDescription,learnMore}) {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 mt-5' style={{padding:"3rem 0 3rem 8rem"}}>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className='mt-4'>
                        <a href={learnMore} style={{textDecoration:"none"}}>Learn more <i className="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                </div>
                <div className='col-6 ' style={{}}>
                    <img src={imageURL} style={{width:"80%"}}/>
                </div>
            </div>
        </div>
     );
}

export default RightSection;