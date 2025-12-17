import React from "react";
import { Link } from "react-router-dom";
import './nav.css';
function Navbar(){
    return(
    <div className="C">
    <div className="B">
        <img src="tv.webp" height={70} width={70} className="imgs"></img> 
        <h1>TV World</h1>
        </div>
        <div className="A">
            <ul>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/contact'>contact</Link></li>
            <li><Link to='/login'>Login</Link></li>
            <li><Link to='/service'>services</Link></li></ul>
            </div>
            </div>
    )
}
export default Navbar;