import React from "react";
import'./nav.css';
function Contact(){
    const Hii=()=>{
        alert("send Message");
    }
    return(
        <>
        <div className="O">
            <div className="z">
            <form>
            <h1>Contact Us</h1>
            <label htmlFor="name">Name</label><br></br>
            <input type="text"></input><br></br>
            <label htmlFor="email">email</label><br></br>
            <input type="email"></input><br></br>
            <label htmlFor="message">message</label><br></br>
            <textarea className="P" rows={10}></textarea><br></br><br></br>
            <button onClick={Hii}>send Message</button><br></br></form></div><br></br>
            <div className="Q"><br></br>
                <div className="address"><br></br>
                    <address><b>Contact Address</b><br></br>
                    Tv showroom pvt located,<br></br>
                    plot No:1, Sector-4,<br></br>
                    samrat Bhavan,<br></br>
                    Thanesar umri Road,<br></br>
                    Kurukshetra,<br></br>
                    Haryana,136118,<br></br>
                    India.
                    </address>
                    </div>
                    
                
                <div className="img">
                    <img src="map.jpg"></img>
                
                </div>
                </div>
            
            
        </div>
        </>
    )}
export default Contact;
