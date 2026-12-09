import { useState } from "react"
export default function LudoBoard() {

    // insted of creating individual state for each variable , we create one state and use obj.
    // let [blueMove , setBlueMove] = useState(0);
    // let [yellowMove , setYellowMove] = useState(0);
    // let [greenMove , setGreenMove] = useState(0);
    // let [redMove , setRedMove] = useState(0);

    let [moves , setMoves] = useState({blue:0 , red:0 , yellow:0 , green:0});

    let [arr, setArr] = useState(["no moves"]);

    // updating value of blue 
    let updateBlue = () => {
        // moves.blue += 1; 
        // console.log(`moves.blue = ${moves.blue}`);
        // setMoves(moves); // UI not update
        // setMoves({...moves}) // using spread

        // using callback
        // setMoves((prevMoves) => {
        //     return {...prevMoves, blue: prevMoves.blue+1};
        // })

        // arr.push("blue moves");
        // setArr(arr);
        // setArr([...arr, "blue moves"]); 

        // using callback = new value depends on prev. value
        setArr((prevArr) => {
           return [...prevArr , "blue moves"];
        });
        console.log(arr);

    }

    // updating value of yellow
      let updateYellow= () => {
        setMoves((prevMoves) => {
            return {...prevMoves, yellow: prevMoves.yellow+1};
        })

    }


    return (
        <div>
            <p>Game Begin !</p>
            <p>{arr}</p>
            <div className="board">
                <p>Blue moves = {moves.blue} </p>
                <button style={{backgroundColor : "blue"}} onClick={updateBlue}>+1</button>
                <p>Yellow moves = {moves.yellow} </p>
                <button style={{backgroundColor : "yellow", color: "black"}} onClick={updateYellow}>+1</button>
                <p>Green moves = {moves.green} </p>
                <button style={{backgroundColor : "green"}}>+1</button>
                <p>Red moves = {moves.red} </p>
                <button style={{backgroundColor : "red"}}>+1</button>
            </div>
        </div>
    )
}