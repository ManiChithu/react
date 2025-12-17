import React,{useReducer} from "react";
import'./reduce.css';

const styles = {
    progressBar: (count)=>({
        backgroundColor:"red",
        width: count *10 + "px",
        height: "30px",
        marginLeft:"800px"
    }),
};
const Counterr = (state,action)=>{
    switch (action.type) {
        case  "increment":
            return{
                count: state.count + 1,
            };
     case "decrement":
                return{
                    count: Math.max(1,state.count -1)
                };
       default:
        return state;          
    }

};
   export default function UseReducer()
   {
    const[counter,dispatch]=useReducer(Counterr,{count: 1});
    return(
        <>
        <div>
            <h1>UseReducer Hook</h1>
            <div style={styles.progressBar(counter.count)}></div><br></br>
            <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
            <div className="w">
            <button onClick={()=>dispatch({type:'decrement'})}>Decrement</button>      
              </div></div>
</>
    )
}