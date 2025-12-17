import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 10);
  };

  const decrement = () => {
    setCount(count - 10);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Count: {count}</h1>

      <button onClick={decrement}> Decrement</button>
      <br></br>
      <br></br>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default Counter;