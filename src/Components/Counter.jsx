import { useState } from "react";
import "./Counter.css";



const Counter = () => {
const [count,setCount] = useState(0);
const handleCount = (operator) => {
    if (operator === "-" && count > 0) {
      setCount(count - 1);
    }
  
    if (operator === "+") {
      setCount(count + 1);
    }
  } 

    return (
        <div clasName="container">
            <h1> Counter </h1>
            <div className="counter-buttons">

           <button onClick={()=>handleCount('-')}>-</button>
            <p>{count}</p>
           <button onClick={()=>handleCount('+')}>+</button>
            </div>
           

        </div>
    );
};

export default Counter;
