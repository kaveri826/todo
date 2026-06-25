// select DOM elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

// try to load saved todos from local storage (if any)
let todos = JSON.parse(localStorage.getItem('todos')) || [];


function saveTodos() {
    // save current todo array to local storage
    localStorage.setItem('todos', JSON.stringify(todos));

}

// create a DOM node for a todo object and append it to the list
function createTodoNode(todo, index) {
    const li = document.createElement('li');

    // checkbox to toggle todo completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;

        // visual feedback : strike through when completed todos
        textspan.style.textDecoration = todo.completed ? 'line-through' : "";
        saveTodos();
    });

    // text of the todo
    const textspan = document.createElement('span');
    textspan.textContent = todo.text;
    textspan.style.margin = '0 8px';
    if (todo.completed) {
        li.style.textDecoration = 'line-through';
    }
    //add double click eventlistner to edit the todo text
    textspan.addEventListener('dblclick', () => {
        const newText = prompt('Edit todo:', todo.text);
        if (newText !== null) {
            todo.text = newText.trim();
            textspan.textContent = todo.text;
            saveTodos();
        }
    });

    // delete button to remove todo
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        todos.splice(index, 1); // remove the todo from the array
        render(); // re-render the list
        saveTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(deleteBtn);

    return li;

}

// render whole todo list from todos array
function render() {
    list.innerHTML = '';

    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });
}

function addTodo() {
    const text = input.value.trim();
    if (!text) {
        return; // ignore empty input
    }
    // push a new todo object to the todos array
    todos.push({ text: text, completed: false });
    input.value = '';
    render();
    saveTodos();
}

// attach event listener to the add button
addBtn.addEventListener('click', addTodo);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});
render(); // initial render of the todo list