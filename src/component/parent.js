import React from "react";
import Child from "./child.js";
function Parent(){
    return(
        <>
        <h1>Parent component</h1>
        <div className="one">
            <Child/>
    </div>
        </>
    )
}
export default Parent;