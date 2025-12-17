import React from "react";
import { FcAbout } from "react-icons/fc";
import { TbBracketsAngleOff } from "react-icons/tb";
import { FaRegWindowRestore } from "react-icons/fa";
import { MdContactMail } from "react-icons/md";
import { VscGithub } from "react-icons/vsc";
import { CiLinkedin } from "react-icons/ci";
import { Link } from "react-router-dom";
import './navbar.css';
function Navbar(){
    return(
        <>
        <div className="D1">
        <div className="A1">
            <h1>GeeK</h1>
            </div>
            <div className="C1">
            <nav>
                <ul>
                    <li><Link to="/Aboutt"> About</Link><FcAbout /></li>
                    <li><Link to="/Projects">Projects</Link><TbBracketsAngleOff /></li>
                    <li><Link to="/Resume">Resume</Link><FaRegWindowRestore /></li>
                    <li><Link to="/Contact">Contact</Link><MdContactMail /></li>
                    <div/>
                   
                </ul>
            </nav>
            </div>
             <div className="E1">
                    <VscGithub />
                    <span><CiLinkedin /></span>
                    </div>
            </div>
            
            </>
    )
}
export default Navbar;