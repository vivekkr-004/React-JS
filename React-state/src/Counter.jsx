import { useState } from "react";
export default function Counter() {

  
    let [count, setCount] = useState(0); //initilization
    console.log("component was re-rendered")

    let inCount = () => {
        // state value -> change -> component re-render
        // setCount((currCount) => {
        //     return currCount + 1;
        // });
        // setCount((currCount) => {
        //     return currCount + 1;
        // });

        // state value constant -> component not re-render 
        setCount(25); 
    }
    return (
        <div>
            <h3>Count = {count}</h3> 
            <button onClick={inCount}>Increase Count</button>
        </div>
    );
}
