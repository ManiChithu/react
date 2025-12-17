import React,{useMemo, useState} from "react";
import'./reducer.css';
function Hello(){
    const[quantity,setQuantity]=useState(1);
    const[price,setPrice]=useState(1000);

    const subtotal = useMemo(()=>
    quantity*price,[quantity,price]);

    const discount = useMemo(()=>{
     return quantity>5 ? subtotal * 0.1:0;
    },[quantity,subtotal]);

    const tax = useMemo(()=>{
        return(subtotal-discount)*0.18;},
        [subtotal,discount]);
    const Total= useMemo(()=>subtotal-discount+tax,[subtotal,discount,tax]);    
    return(
        <><div className="one">
            <h1>Dynamic pricing Calculato(UseMemo)</h1>
            <form>
                <label htmlFor="quantity">Quantity</label><br></br>
                <input type="number" value={quantity}onChange={(e)=>setQuantity(Number(e.target.value))}></input><br></br>
                <label htmlFor="price">price per Item(₹):</label><br></br>
                <input type="number"value={price}onChange={(e)=>setPrice(Number(e.target.value))}></input><br></br>
            </form>
        </div>
        <div className="two">
         <h2>pricing Breakdown</h2>
        <div className="three">
            <p>subtotal:{subtotal}</p>
            <hr></hr>
            <p>Discount:{discount}</p>
            <hr></hr>
            <p>Tax(18%GST):{tax.toFixed(1)}</p>
            <hr></hr>
            <p>Total:₹{Total.toFixed(1)}</p>
        </div>
        </div>
        </>
    )
}
export default Hello;