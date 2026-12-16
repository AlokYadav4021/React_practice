import React, { useState } from "react";

function Counter() {
  let [counter, setCounter] = useState(0);

  return (
    <>
      <h1>Count is :{counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>Increase</button>
      <button onClick={() => setCounter((counter = 0))}> Reset</button>
      <button onClick={() => setCounter(counter - 1)}>Decrease</button>
    </>
  );
}

export default Counter;
