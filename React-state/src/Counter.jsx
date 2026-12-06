import { useState } from "react";
export default function Counter() {
    // let arr = useState(10);
    // console.log(arr); // it return an array exactlly 2 value.

    let [count, setCount] = useState(0);

    let inCount = () => {
        // count += 1;
        setCount(count + 1); // re-render/update
        console.log(count);
    }
    return (
        <div>
            <h3>Count = {count}</h3>
            <button onClick={inCount}>Increase Count</button>
        </div>
    );
}
// UseState : is a react hook that lets you add a state variable to your component.
// state variable : jese he component me koi changes ho oske re-render karado
// docs : https://react.dev/learn/state-a-components-memory