import React from 'react';

function LeftSection({imageURL,productName,productDescription,tryDemo,learnMore,googlePlay,appStore}) {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 ' style={{padding:"3rem 0 3rem 6rem"}}>
                    <img src={imageURL} style={{width:"80%"}}/>
                </div>
                <div className='col-6 p-5 mt-5'>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className='mt-4'>
                        <a href={tryDemo} style={{textDecoration:"none"}} >Try demo <i className="fa-solid fa-arrow-right-long"></i></a>
                        <a href={learnMore} style={{textDecoration:"none", marginLeft:'92px'}} >Learn more <i className="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                    <div className='mt-4'>
                        <a href={googlePlay} style={{textDecoration:"none"}} ><img src='media/images/googlePlayBadge.svg'/></a>
                        <a href={appStore} style={{textDecoration:"none", marginLeft:'50px'}} ><img src="media/images/appstoreBadge.svg"/></a>                        
                    </div>
                </div>
            </div>
        </div>
     );
}

export default LeftSection;