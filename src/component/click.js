import { useState } from "react";
import'./click.css';
function Hello(){
    const[Submit,setSubmit]=useState('');



return(
    <>
    <div className="one">
        <form>
            <h1>Input Form</h1>
            <label htmlFor="name">Name:</label><br></br>
            <input type="text"></input>
            <label htmlFor="Email">Email:</label><br></br>
            <input type="text"></input>
            <button>Submit</button>
        </form>
    </div>
    </>
)







}
    export default Hello;