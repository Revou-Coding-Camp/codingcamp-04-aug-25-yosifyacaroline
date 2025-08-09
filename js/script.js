document.addEventListener("DOMContentLoaded", function () {
    const todoInput = document.getElementById("todo-input");
    const dateInput = document.getElementById("date-input");
    const addTodoButton = document.getElementById("add-todo-button");
    const todoList = document.getElementById("todo-list");
    const deleteAllButton = document.getElementById("delete-all-button");
    const filterButton = document.getElementById("filter-button");

    let todos = [];

    function renderTodos(list = todos) {
        todoList.innerHTML = "";
        if (list.length === 0) {
            const msg = document.createElement("p");
            msg.textContent = "No todos added yet";
            msg.className = "text-gray-700";
            todoList.appendChild(msg);
            return;
        }
        list.forEach(todo => {
            const p = document.createElement("p");
            p.className = "bg-gray-100 p-2 my-2 rounded shadow";
            p.textContent = `${todo.text} - ${todo.date}`;
            todoList.appendChild(p);
        });
    }

    addTodoButton.addEventListener("click", function (e) {
        e.preventDefault();
        const todoValue = todoInput.value.trim();
        const dateValue = dateInput.value.trim();
        if (todoValue !== "" && dateValue !== "") {
            todos.push({ text: todoValue, date: dateValue });
            renderTodos();
            todoInput.value = "";
            dateInput.value = "";
            todoInput.focus();
        } else {
            alert("Silakan masukkan todo dan tanggal dulu.");
        }
    });

    deleteAllButton.addEventListener("click", function () {
        todos = [];
        renderTodos();
    });

    filterButton.addEventListener("click", function () {
        const filterDate = prompt("Enter date to filter (YYYY-MM-DD):");
        if (filterDate) {
            const filtered = todos.filter(todo => todo.date === filterDate);
            renderTodos(filtered);
        }
    });

    // Initial render
    renderTodos();
});