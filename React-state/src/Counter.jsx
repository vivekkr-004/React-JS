import { useState } from "react";
export default function Counter() {

  
    let [count, setCount] = useState(0); //initilization
  

    let inCount = () => {
        // setCount(count + 1); 
        // setCount(count + 1); // ye nhi print hoga 2 , 4 ,6 

        // use callback

        setCount((currCount) => {
            return currCount + 1;
        });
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
