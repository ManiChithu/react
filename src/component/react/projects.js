import React from 'react'
import { TbBracketsAngleOff } from "react-icons/tb";
import { MdHome } from "react-icons/md";
// import Nav2 from '../nav2';

export default function Projects() {
  return (
    <>
    
    <div>
      <div className='X1'>
          
            
            
            <MdHome color='blue' className='home'/><p className='top' style={{color:"blue"}}>/Home/</p>
      
          
          </div>
      <h1><TbBracketsAngleOff />Projects</h1>
    </div>
    <div className='J1'>
    <div className='F1'>
      <h2>Read For Speed-Smart India Hackathon 2022</h2>
      <p>Designed the UI and implemented CSS styling for the website ,<br></br>
       optimizing performance and design across all pages</p>

    </div>
    <div className='G1'>
      <h2>Training and placement cell website official</h2>
      <p>Designed and developed the official placement website for<br></br>
      the university using HTML, CSS,javascript,jQuery, and<br></br>
      Boostrap</p>
      </div></div>
      <div className='K1'>
      <div className='H1'>
        <h2>E-commerce Platform</h2>
        <p> Build a fully functional e-commerce platform with features like<br></br>
        product listing ,cart management,and user authentication</p></div> 
        <div className='I1'>
          <h2>Social Media Dashboard</h2>
          <p> Developed a social media dashboard that allows users to<br></br>
          and manage their social media accounts in one place.</p></div> </div> 
    </>

  )
}