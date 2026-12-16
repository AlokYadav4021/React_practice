import React, { useState } from 'react'

function Fruits() {

    let [fruits,setFruits] = useState("Fruits") 
  return (
    <div>
      <h1>Which Fruit you Want :- {fruits}</h1>
      <button onClick={() => setFruits("Mango")}>Mango</button>
      <button onClick={() => setFruits("Banana")}>Banana</button>
      <button onClick={() => setFruits("PineApple")}>PineApple</button>
      <button onClick={() => setFruits("Chikuu")}>Chikuu</button>
      <button onClick={() => setFruits("Berry")}>Berry</button>
    </div>
  );
}

export default Fruits
