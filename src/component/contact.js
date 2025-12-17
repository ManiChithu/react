import React from 'react'
import { CiLinkedin } from "react-icons/ci";
import { VscGithub } from "react-icons/vsc";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { MdHome } from "react-icons/md";

// import Nav2 from '../nav2';

export default function Contact() {
  return (
    <div>
      <div className='X1'>
      <MdHome color='blue' className='home'/><p className='top' style={{color:"blue"}}>/Home/</p>
    </div>
      {/* <Nav2/> */}
      <div className='Q1'>
      <h1>Contact</h1>
      </div>
      
      <div className='P1'>
      <p>Feel free to reach out for collaboration or inquiries</p>
      <h4>< MdEmail color="darkcyan"/> jeyachithra@gmail.com</h4>
      <h4><CiLinkedin color="darkcyan"/> Linked in</h4>
      <h4><VscGithub color="darkcyan"/> GitHub</h4>
      <h4><FaPhoneAlt color="darkcyan"/> 6366xxxxxx5</h4>
      </div>
    </div>
  )
}
