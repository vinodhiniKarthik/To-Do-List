
// ==========================================
// INTERACTIVE TO-DO LIST APPLICATION
// ==========================================


// 1. Get HTML Elements

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter-btn");


// 2. Load Saved Tasks from Local Storage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// 3. Save Tasks to Local Storage

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// 4. Display Tasks

function displayTasks() {

    // Clear previous tasks
    taskList.innerHTML = "";

    // Filter tasks
    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    // Display empty message
    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <p class="empty-message">
                No tasks found. Add a new task!
            </p>
        `;
    }

    // Display each task
    filteredTasks.forEach(task => {

        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        // Task text
        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        // Action buttons container
        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        // Add buttons to container
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        // Add elements to task card
        taskItem.appendChild(checkbox);
        taskItem.appendChild(taskText);
        taskItem.appendChild(actions);

        // Add task card to task list
        taskList.appendChild(taskItem);

    });

    // Update task count
    taskCount.textContent =
        `${tasks.length} tasks | ${
            tasks.filter(task => !task.completed).length
        } pending | ${
            tasks.filter(task => task.completed).length
        } completed`;

}


// 5. Add New Task

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    displayTasks();

}


// 6. Complete or Uncomplete Task

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });

    saveTasks();

    displayTasks();

}


// 7. Edit Existing Task

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return;
    }

    const updatedText = prompt(
        "Edit your task:",
        task.text
    );

    if (updatedText === null) {
        return;
    }

    if (updatedText.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    task.text = updatedText.trim();

    saveTasks();

    displayTasks();

}


// 8. Delete Task

function deleteTask(id) {

    const confirmDelete = confirm(
        "Do you want to delete this task?"
    );

    if (!confirmDelete) {
        return;
    }

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    displayTasks();

}


// 9. Filter Tasks

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();

    });

});


// 10. Add Task Button Event

addTaskBtn.addEventListener("click", addTask);


// 11. Press Enter to Add Task

taskInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        addTask();
    }

});


// 12. Display Saved Tasks When Page Loads

displayTasks();


// ==========================================
// END OF TO-DO LIST APPLICATION
// ==========================================
