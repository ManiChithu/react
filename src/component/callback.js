import { useCallback,useState } from "react";
import'./callback.css';
function Callback(){
    const[first,setFirst]=useState(0);
    const[second,setSecond]=useState(0);
    const increment=useCallback(()=>{
        setFirst((prev=>prev+10));
    },[])
    const decrement=useCallback(()=>{
        setSecond((prev=>prev-10));
    },[])
     const Result=
     first+second
    
return(
     <>
     <div className="one" style={{textAlign:"center"}}>
         <h1>useCallback Example</h1>
         <div className="two">
        <p>first value:{first}</p>    
            <button onClick={increment}className="on">+10</button>
                <p>second value:{second}</p>
            <button onClick={decrement}className="on">-10</button>
            <p>Result:{Result}</p>
                </div>
                </div></>
        )}
    export default Callback;