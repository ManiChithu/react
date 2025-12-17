import'./grant.css';
import Parent from './parent';
import { newContext } from './context.js';
import { useState } from 'react';
function GrantParent(){
    const [names,setNames]=useState("chithu")
    const Hello=()=>{
        setNames(" R.jeyachithra")
    }
    return(
        <>
        <div className='two'>
            <h1>GrantParent</h1>
            <p>Family Name:{names}</p>
         <button onClick={Hello}>change family name</button>
        <div className='three'>
            <newContext.Provider value={names}>
                <Parent/>
                </newContext.Provider>

        </div>
        </div>
        
        </>
    )
}
export default GrantParent;