import React, { useState } from "react";
import './task13 calculator.css';
import { evaluate} from 'mathjs';
 

function Calculator(){
    const[value,setValue] = useState('')

    return(
        <>
        <div className="zero"> 
            <h1>CALCULATOR</h1>
            <form>
                <div className="display">
                <input type="text" id="one" value={value}></input> 
            </div>
            <div className="one">
                <input type="button" value="Ac" onClick={e=>setValue('')}/> 
                <input type="button" value="Del" onClick={e=>setValue(value.slice(0,-1))}/> 
                <input type="button" value="%" onClick={e=>setValue(value+e.target.value)}/> 
                <input type="button" value="+" onClick={e=>setValue(value+e.target.value)}/> 
            </div>
            <div className="one">
                <input type="button" value="7" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="8" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="9" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="-" onClick={e=>setValue(value+e.target.value)}/> 
            </div>
            <div className="one">
                <input type="button" value="4" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="5" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="6" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="*" onClick={e=>setValue(value+e.target.value)}/> 
            </div>
            <div className="one">
                <input type="button" value="1" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="2" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="3" onClick={e=>setValue(value+e.target.value)} />
                <input type="button" value="/" onClick={e=>setValue(value+e.target.value)}/> 
            </div>
            <div>
                <input type="button" value="000" onClick={e=>setValue(value+e.target.value)}/>
                <input type="button" value="00" onClick={e=>setValue(value+e.target.value)}/>
                <input type="button" value="0" onClick={e=>setValue(value+e.target.value)}/>
                <input type="button" value="=" onClick={e=>setValue(evaluate(value).toString())}/>
           </div>
        </form>
        </div>
        </>
    )

}
export default Calculator;