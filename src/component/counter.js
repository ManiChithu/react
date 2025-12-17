import React,{useState} from "react";

const Counter = () =>
{
    const[count,setcount]=useState(0);
    return(
        <>
        <div>
            <h1>Counter</h1>
            <p>count:{count}</p> 
            <p>{alert(count)}</p>  
            <button onClick={()=>setcount("count+1")}>Increment</button>      
            </div></>
    )
}
export default Counter;