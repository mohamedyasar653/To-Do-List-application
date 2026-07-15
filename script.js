const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {

    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {

        if (currentFilter === "active")
            return !task.completed;

        if (currentFilter === "completed")
            return task.completed;

        return true;
    });

    filtered.forEach(task => {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        if (task.completed)
            li.classList.add("completed");

        li.innerHTML = `
        <div class="task">
            <input
                type="checkbox"
                class="toggle"
                ${task.completed ? "checked" : ""}
            >

            <span>${task.text}</span>
        </div>

        <div class="actions">

            <button class="edit">
                Edit
            </button>

            <button class="delete">
                Delete
            </button>

        </div>
        `;

        taskList.appendChild(li);

    });

}

// Add Task
addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "")
        return;

    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";

});

// Enter Key
taskInput.addEventListener("keypress", e => {

    if (e.key === "Enter")
        addBtn.click();

});

// Event Delegation
taskList.addEventListener("click", e => {

    const li = e.target.closest("li");

    if (!li)
        return;

    const id = Number(li.dataset.id);

    // Delete
    if (e.target.classList.contains("delete")) {

        tasks = tasks.filter(task => task.id !== id);

    }

    // Edit
    if (e.target.classList.contains("edit")) {

        const task = tasks.find(task => task.id === id);

        const newText = prompt(
            "Edit Task",
            task.text
        );

        if (newText !== null && newText.trim() !== "")
            task.text = newText.trim();

    }

    // Toggle Complete
    if (e.target.classList.contains("toggle")) {

        const task = tasks.find(task => task.id === id);

        task.completed = e.target.checked;

    }

    saveTasks();
    renderTasks();

});

// Filter
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

renderTasks();