import { useState } from "react";
// uuid for npm website . uuid used to genereate unique key .
import { v4 as uuidv4 } from 'uuid';

export default function ToDoList() {

    // State to store all the todo tasks
    let [todos, setTodos] = useState([{task: "sample task", id: uuidv4(), isDone : false}]);

    // State to store the current input value
    let [newTodo, setNewTodo] = useState("");

    // Add new task to the todos array
    let addNewTask = () => {
        // console.log("We have to add new task in todo");

        // Spread operator copies existing tasks and adds the new task
        setTodos((prevTodo) => {
           return [...prevTodo, {task: newTodo , id: uuidv4(), isDone : false}]
        });
        // Clear input field after adding task
        setNewTodo("");
    };

    // Update state whenever user types in the input field
    let updateTodoValue = (event) => {
        // console.log(event.target.value);
        setNewTodo(event.target.value);
    }

    let deleteTodo = (id) => {
        // console.log("delete btn working");
        // console.log(id);

        // to remove ele form array we use filter 
        setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));
        

    };

    // to update value we use = map
    let markAllDone = () => {

      setTodos((prevTodos) => 
        prevTodos.map((todo) => {
        return {
            ...todo,
           isDone: true,
        };
        }) 
        );
    
    }

    let markAsDone = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => {
                if(todo.id == id) {
                    return {
                        ...todo,
                        isDone : true
                    };

                } else {
                    return todo;
                }
            })
        );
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
                {/* to update or replace existing ele from array we use map */}
                {
                    todos.map((todo) => (
                        <li key = {todo.id}>
                            <span style={todo.isDone ? {textDecorationLine : "Line-through"} : {} }>{todo.task}</span>
                            &nbsp;&nbsp;&nbsp;&nbsp;
                            <button onClick = {() => deleteTodo(todo.id)}>delete</button>
                            &nbsp;&nbsp;&nbsp;
                            <button onClick={() => markAsDone(todo.id)}>Mark As Done</button>
                        </li>
                    ))
                }
            </ul>
            <br></br>
            <button onClick={markAllDone}>Mark all as done</button>
        </div>
    );
}


// learn whic fun to avoid and what to prefer : https://react.dev/learn/updating-arrays-in-state