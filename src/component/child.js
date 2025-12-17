import React from "react";
import {useContext} from"react";
import {newContext}from"./context.js";
function Child()
{
    const names=useContext(newContext);
    return(
        <>
        <div>
            <h1>Child component</h1>
            <p>I am a child from {names} family</p>
        </div>
        </>
    )
}
export default Child;