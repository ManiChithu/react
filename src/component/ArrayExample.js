import React from "react";
function Arrayexample(props){
    const{items} = props;
    return(
        <>
        <div>
            <h2>Item List</h2>
            <ul>
                {items.map((item)=>(
                    <li>{item.name}</li>
                ))}
            </ul>
            </div>
            </>
    )
}
export default Arrayexample;