import React from "react";
function Login(){
    const button=()=>{
        alert("Login successfully")
    }
    return(
        <>
        <div className="R">
            <form>
                <h1>TV showroom</h1>
                <input type="email" placeholder="email"></input><br></br><br></br>
                <input type="password" placeholder="password"></input><br></br><br></br>
                <button onClick={button}>Login</button>  
            </form>
        </div>
        </>
    )
}
export default Login;