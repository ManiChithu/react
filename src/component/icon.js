import React from "react";
import './icon.css';
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { FaWhatsappSquare } from "react-icons/fa";
function Demo(props){
    return(
        <div className="I">
            <img src="baby.jpeg" height={250} width={250}alt="baby"/>
            <div className="m"></div>
            <div className="s"></div>
            <h1>{props.name}</h1>
            <h2>{props.about}</h2>
            <p>The front-end user interface to the back-end server<br></br> infrastruture,business logic and database<br></br> management.</p>
            <div id="z">
            <FaFacebook className="one" />
            <FaInstagram className="one"/>
            <CiTwitter className="one" />
            <FaWhatsappSquare className="one"/>
        </div>
        </div>
    )
}
export const Icon =()=>{
    return(<>
        <Demo name="chithra"
        about="Full stack developer"/>
        </>
    )
}


export default Icon;