import React from "react";
import { MdHome } from "react-icons/md";
function About(){
    return(
        
        <>
        <div className='X1'>
              <MdHome color='blue' className='home'/><p className='top' style={{color:"blue"}}>/Home/</p>
            </div>
        
     <div style={{textAlign:"center"}} className="B1">
     <img src="user.jpg"  />
 <p style={{textAlign:"center"}}>I am a skilled Intersip Trainee with over 6 months of hands-on experence in Full-Stack <br></br> 
 Web development  My expertise includes using yechnologoes such as Node.js, Java, JSP,<br></br>
     HTML,CSS, and Boostrap. As a problem solver, I have sucessfully designed and<br></br> 
     developed user-friendly, responsive web applications.</p>
            </div>
            
        </>
        )
    }
    export default About;

