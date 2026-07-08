import React, { useState, useEffect } from "react";

function TodoList() {

    const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    const [newTodo, setNewTodo] = useState("");

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    function handleInputChange(event){
        setNewTodo(event.target.value);
    }

    function AddTodo() {

    if (newTodo.trim() === "") return;

    const todoObject = {
        id: Date.now(),
        text: newTodo,
        completed: false
    };

    setTodos(prev => [...prev, todoObject]);

    setNewTodo("");
}

    function DeleteTodo(id) {

    setTodos(todos.filter(todo => todo.id !== id));

}

    function moveTodoUp(index){
        if(index>0){
            const updatedTodos=[...todos];
            [updatedTodos[index],updatedTodos[index-1]]=[updatedTodos[index-1],updatedTodos[index]];
            setTodos(updatedTodos);
        }
    }
    
    function moveTodoDown(index){
        if(index<todos.length-1){
            const updatedTodos=[...todos];
            [updatedTodos[index],updatedTodos[index+1]]=[updatedTodos[index+1],updatedTodos[index]];
            setTodos(updatedTodos);
        }
    }

    function handleKeyPress(event){
        if(event.key==="Enter"){
            AddTodo();
        }
    }

    function doubleClickEdit(id) {

    const newText = prompt(
            "Edit Todo:",
            todos.find(todo => todo.id === id)?.text
        );


    if (newText === null || newText.trim() === "")
        return;

    setTodos(

        todos.map(todo =>
            todo.id === id
                ? { ...todo, text: newText.trim() }
                : todo
        )

    );

}

function toggleComplete(id) {

    setTodos(

        todos.map(todo =>
            todo.id === id
                ? {
                      ...todo,
                      completed: !todo.completed
                  }
                : todo
        )

    );

}

    return (
    <div className="to-do-list">
        <h1>To Do List</h1>
        <div>
            <input className="todo-input"
                   type="text" 
                   placeholder="Enter a new todo..." 
                   value={newTodo} 
                   onChange={handleInputChange}
                   onKeyDown={handleKeyPress} />
            <button 
                    className="add-button"
                    onClick={AddTodo}>
                        Add
                    </button>
        </div>
        <ol className="todo-list">
            {todos.map((todo, index) => (
                <li key={todo.id}>
                    <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleComplete(todo.id)}
                        />
                    <span className="text"
                    style={{
                            textDecoration: todo.completed
                                ? "line-through"
                                : "none"
                        }}
                    onDoubleClick={() => doubleClickEdit(todo.id)}>
                        {todo.text}
                    </span>
                    <button className="delete-button" onClick={() => DeleteTodo(todo.id)}>Delete</button>
                    <button className="move-up-button" onClick={() => moveTodoUp(index)}>up</button>
                    <button className="move-down-button" onClick={() => moveTodoDown(index)}>down</button>
                </li>
            ))}
        </ol>   

    </div>
   
)

}
export default TodoList