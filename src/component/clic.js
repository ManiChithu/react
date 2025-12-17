import React from "react";
import { useState } from "react";
import'./clic.css';
import { log } from "mathjs";

function Hello(){
    const[name,setName]=useState('');
    const[email,setEmail]=useState('');

    function Change(event){
        setName (event.target.value);
    }
    function Changee(event){
        setEmail (event.target.value);
    }
    function Submit(event){
       event.preventDefault();
        console.log (name);
        console.log (email);
    }
return(
    <>
    <div className="one">
        <form>
            <h1>Input Form</h1>
            <label htmlFor="name" >Name:</label><br></br>
            <input type="text" onChange={Change} ></input><br></br>
            <label htmlFor="Email" >Email:</label><br></br>
            <input type="text"  onChange={Changee}></input><br></br><br></br>
            <button onClick={Submit}>Submit </button>
        </form>
    </div>
    </>
)
}
 export default Hello;