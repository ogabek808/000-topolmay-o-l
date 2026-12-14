const input = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const todoList = document.querySelector("#todo-list");

let todos = [];

try {
    const saved = localStorage.getItem("todo");
    todos = saved ? JSON.parse(saved) : [];
} catch {
    todos = [];
}

function saveTodos() {
    localStorage.setItem("todo", JSON.stringify(todos));
}

function renderTodo(text) {
    const li = document.createElement("li");
    li.textContent = text;
    todoList.append(li);
}

function addTodo() {
    const text = input.value.trim();
    if (!text) return;

    renderTodo(text);
    todos.push(text);
    saveTodos();
    input.value = "";
    input.focus();
}

todos.forEach((todo) => renderTodo(todo));

addBtn.addEventListener("click", addTodo);

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTodo();
    }
});