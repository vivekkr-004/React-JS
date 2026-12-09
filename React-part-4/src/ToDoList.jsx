import { useState } from "react";
// uuid for npm website . uuid used to genereate unique key .
import { v4 as uuidv4 } from 'uuid';

export default function ToDoList() {

    // State to store all the todo tasks
    let [todos, setTodos] = useState([{task: "sample task", id: uuidv4()}]);

    // State to store the current input value
    let [newTodo, setNewTodo] = useState("");

    // Add new task to the todos array
    let addNewTask = () => {
        // console.log("We have to add new task in todo");

        // Spread operator copies existing tasks and adds the new task
        setTodos([...todos, {task: newTodo , id: uuidv4()}]);

        // Clear input field after adding task
        setNewTodo("");
    };

    // Update state whenever user types in the input field
    let updateTodoValue = (event) => {
        // console.log(event.target.value);
        setNewTodo(event.target.value);
    }
    return (
        <div>

            {/* Controlled input: React state controls the input value */}
            <input type="text"
                placeholder="Add a task"
                onChange={updateTodoValue}
                value={newTodo}>
            </input>
            <br></br>
            <button onClick={addNewTask} >Add Task</button>
            <br></br>
            <br></br>
            <br></br>

            <hr></hr>
            <h4>Task to do</h4>
            <ul>

                {/* map() iterates over todos and renders each task */}
                {
                    todos.map((todo) => (
                        <li key = {todo.id}>{todo.task}</li>
                    ))
                }
            </ul>
        </div>
    );
}