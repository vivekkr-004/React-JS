import { useState } from "react";

   function inti() {
        console.log("init was executed");
        return Math.random();
    }
  
export default function Counter() {


    let [count, setCount] = useState(inti); //lazy initilization
    console.log("component was re-rendered")

    let inCount = () => {
        setCount((currCount) => {
            return currCount + 1;
        });
    }
    return (
        <div>
            <h3>Count = {count}</h3> 
            <button onClick={inCount}>Increase Count</button>
        </div>
    );
}
