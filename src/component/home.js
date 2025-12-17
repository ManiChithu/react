import React from "react";
import './nav.css'
function Home(){
    return(
        <>
        <div className="D">
            <div className="E">
            <img src="tv.webp" height={70} width={70} className="imgs"></img>    
            <h1>TV Showroom</h1>
            </div>
            <p style={{textAlign:"center"}}>Explor the latest  TVs in our collection</p>
        </div>
        <div className="I">
        <div className="F">
         <img src="tv.webp"/>
         <h1>samsung 55" 4k UHD</h1><br></br>
         <h3>₹52,999</h3></div>
         <div className="F">

        <img src="tvs.webp"/>
        <h1>LG OLED 48"</h1>
        <h3>Ultra Thin| Dolly Vision</h3>
        <h3>₹89,990</h3>
        </div>
        <div className="F">
     <img src="tvsss.webp"/>
     <h1>Sony Bravia 65"</h1>
     <h3>Android TV | XR Processor</h3>
     <h3>₹1,12,000</h3></div>
     </div> 
     <div className="J">
     <p>@2025 TV Showroom.All rights reserved</p></div>
     <div className="K">
        <p> Home  About  Services   Contact </p><br></br>
        <p>@2025 TV Showroom.All rights reserved</p>

     </div>
            
        </>
    )
}
export default Home;