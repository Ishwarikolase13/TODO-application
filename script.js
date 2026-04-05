const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// Load todos from localStorage
document.addEventListener("DOMContentLoaded", loadTodos);

addBtn.addEventListener("click", addTodo);

function addTodo() {
  const text = input.value.trim();

  if (text === "") return;

  createTodoElement(text);
  saveToLocalStorage(text);

  input.value = "";
}

function createTodoElement(text) {
  const li = document.createElement("li");
  li.textContent = text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.classList.add("delete-btn");

  delBtn.addEventListener("click", () => {
    li.remove();
    removeFromLocalStorage(text);
  });

  li.appendChild(delBtn);
  list.appendChild(li);
}

// Save to localStorage
function saveToLocalStorage(todo) {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Load todos
function loadTodos() {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos.forEach(todo => createTodoElement(todo));
}

// Remove from localStorage
function removeFromLocalStorage(todo) {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos = todos.filter(t => t !== todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}