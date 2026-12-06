import { useState } from "react";
export default function Counter() {

    // as state changes , whole component re-render
    let [count, setCount] = useState(0); //initilization
    // console.log("Component re-rendered")
    // console.log(`count = ${count}`);

    let inCount = () => {
        setCount(count + 1); // re-render/update
        console.log(`inside inCount , count = ${count}`); // re-render ke pehele ke stage 
    }
    return (
        <div>
            <h3>Count = {count}</h3> 
            <button onClick={inCount}>Increase Count</button>
        </div>
    );
}
