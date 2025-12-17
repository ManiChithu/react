import React from 'react';
import img from './image/yotube.png';
function Note()
{
return(
    <>
    <div style={{backgroundColor:"lightgreen"}}>
        <h1 style={{color:"blue",textAlign:"center",textDecoration:"underline",marginright:"200px"}}>
            Example for Inline css </h1>
        <p style={{color:"red",textAlign:"center"}}>
            cascading style sheet is a style language that definitiones layout of<br />
             HTML documents. CSS properties such as  background. border, font ,<br />
             float, display, margin, opacity, padding,text-align,<br />
             vertical-align,position,color etc.</p>
        <h2 style={{color:"deeppink",textDecoration:"underline",textAlign:"center",marginRight:"200px"}}>Image affected with styles</h2>
        <img src={img} style={{marginLeft:"480px",}} />
    </div>
    </>
)
}
export default Note;