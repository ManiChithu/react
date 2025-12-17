import React from 'react'
import { FaRegWindowRestore } from "react-icons/fa";
import { TbFlowerFilled } from "react-icons/tb";
import { PiFlowerFill } from "react-icons/pi";
import { TbBracketsAngleOff } from "react-icons/tb";
import { PiBracketsAngleFill } from "react-icons/pi";
import { MdHome } from "react-icons/md";
// import Nav2 from '../nav2';


export default function Resume() {
  return (
    <div>
      <div className='X1'>
            <MdHome color='blue' className='home'/><p className='top' style={{color:"blue"}}>/Home/</p>
      
          
          </div>
      <h1 ><FaRegWindowRestore />Resume</h1>
      <h3 style={{textAlign:"center"}}>Download my resume to learn more about my professional experience and skill.</h3>
      <button className='L1'>Download Resume</button>
      <h1> < TbFlowerFilled/><PiFlowerFill/>Skills</h1><br></br>
      <div className='O1'>
      <div className='M1'>
      <button><TbBracketsAngleOff />HTML</button>
      <button><TbBracketsAngleOff />CSS</button>
      <button><TbBracketsAngleOff />javascript</button>
      <button>< PiBracketsAngleFill/>React</button>
      <button><PiBracketsAngleFill />Boostrap</button>
      <button><PiBracketsAngleFill />DSA</button>
      <button><PiBracketsAngleFill/>Node.js</button>
      </div><br></br>
      <div className='N1'>
      <button><PiBracketsAngleFill/>Python</button>
      <button><PiBracketsAngleFill/>Java</button>
      </div>
      </div>
    </div>
  )
}
