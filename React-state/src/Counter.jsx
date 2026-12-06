export default function Counter() {
    let count = 0; 

    function inCount() {
        count += 1;
        console.log(count);
    }
    // basically console me count update ho raha hai but , UI/DOM me update nhi ho raha hai.
    // to solve this problem we use state. basically state store dynamic data and changes over time.
    // or component state ko re-render karata hai.
    return (
        <div>
            <h3>Count = {count}</h3>
            <button onClick={inCount}>Increase Count</button>
        </div>
    );
}
// React Hooks are special functions that let you use React features inside functional components.