import React from "react";
import { FcAbout } from "react-icons/fc";
import { TbBracketsAngleOff } from "react-icons/tb";
import { FaRegWindowRestore } from "react-icons/fa";
import { MdContactMail } from "react-icons/md";
import { VscGithub } from "react-icons/vsc";
import { CiLinkedin } from "react-icons/ci";
import { Link } from "react-router-dom";
function Hello(){
    return(
        <><div className="A">
            <h1>GeeK</h1>
            <nav>
                <ul>
                    <li><Link to="/About"> About</Link><FcAbout /></li>
                    <li><Link to="/Projects">Projects</Link><TbBracketsAngleOff /></li>
                    <li><Link to="/Resume">Resume</Link><FaRegWindowRestore /></li>
                    <li><Link to="/Contact">Contact</Link><MdContactMail /></li>
                    <VscGithub />
                    <CiLinkedin />
                </ul>
            </nav>
            
            </div></>
    )
}
export default Hello;