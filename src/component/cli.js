import React,{useState} from "react";
import './cli.css';
function Hello(){
    const[textarea,setTextarea]=useState('');
    const Hello =(e)=>{
    setTextarea(e.target.value);
    }
    const Hii=()=>{
        alert(textarea);
    }
return(
    <>
    <div>
        <h1>Form Textarea</h1>
        <p>content:</p>
        <textarea value={textarea}onChange={Hello} cols={40} rows={20}></textarea><br></br>
        <button onClick={Hii}>submit</button>
        <p>{textarea}</p>
    </div>
    </>
)}
export default Hello;