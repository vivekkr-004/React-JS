// click event 
function handleClick(event) {
    console.log("Hello !");
    console.log(event);
}

function handleMouseOver() {
    console.log("bye");
}

function handleDblClick() {
    console.log("you double clicked");
}

export default function Button () {
    return (
        <div>
          <button onClick={handleClick}>Click me !</button>
          <p onMouseOver={handleMouseOver}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur eveniet culpa architecto est exercitationem quidem!</p>
          <button onDoubleClick={handleDblClick} >Double click me!</button>
        </div>
    );
}