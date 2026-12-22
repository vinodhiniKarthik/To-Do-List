
// ========================================
// TASKFLOW - SMART PRODUCTIVITY DASHBOARD
// ========================================


// DOM ELEMENTS

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskCategory = document.getElementById("taskCategory");
const taskPriority = document.getElementById("taskPriority");
const taskDueDate = document.getElementById("taskDueDate");

const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priorityFilter = document.getElementById("priorityFilter");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const overdueTasks = document.getElementById("overdueTasks");

const progressPercentage = document.getElementById("progressPercentage");
const progressBar = document.getElementById("progressBar");
const progressMessage = document.getElementById("progressMessage");

const visibleTaskCount = document.getElementById("visibleTaskCount");
const taskListTitle = document.getElementById("taskListTitle");
const currentDate = document.getElementById("currentDate");


// APPLICATION STATE

let tasks = loadTasks();

let currentView = "all";
let editingTaskId = null;


// LOAD TASKS FROM LOCAL STORAGE

function loadTasks() {

    try {
        const savedTasks = JSON.parse(
            localStorage.getItem("taskflow_tasks")
        );

        return Array.isArray(savedTasks) ? savedTasks : [];

    } catch (error) {

        console.error("Could not load saved tasks:", error);
        return [];

    }

}


// SAVE TASKS

function saveTasks() {

    localStorage.setItem(
        "taskflow_tasks",
        JSON.stringify(tasks)
    );

}


// FORMAT DATE

function formatDate(dateString) {

    if (!dateString) {
        return "No due date";
    }

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}


// GET TODAY'S DATE

function getToday() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// DISPLAY CURRENT DATE

function displayCurrentDate() {

    const today = new Date();

    currentDate.textContent = today.toLocaleDateString(
        "en-IN",
        {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


// CHECK OVERDUE TASK

function isOverdue(task) {

    return (
        !task.completed &&
        task.dueDate &&
        task.dueDate < getToday()
    );

}


// UPDATE DASHBOARD

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const overdue = tasks.filter(
        task => isOverdue(task)
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);


    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

    overdueTasks.textContent = overdue;

    progressPercentage.textContent = percentage + "%";

    progressBar.style.width = percentage + "%";


    if (total === 0) {

        progressMessage.textContent =
            "Start adding tasks to track your progress.";

    } else if (percentage === 100) {

        progressMessage.textContent =
            "Amazing! You have completed all your tasks.";

    } else {

        progressMessage.textContent =
            `${completed} out of ${total} tasks completed. Keep going!`;

    }

}


// CREATE TASK

function addTask(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {

        alert("Please enter a task description.");

        taskInput.focus();

        return;

    }


    const task = {

        id: Date.now().toString() +
            Math.random().toString(36).slice(2, 7),

        title: title,

        category: taskCategory.value,

        priority: taskPriority.value,

        dueDate: taskDueDate.value,

        completed: false,

        createdAt: new Date().toISOString()

    };


    tasks.unshift(task);

    saveTasks();

    taskForm.reset();

    taskPriority.value = "Medium";

    displayTasks();

    taskInput.focus();

}


// DISPLAY TASKS

function displayTasks() {

    taskList.innerHTML = "";


    let filteredTasks = [...tasks];


    // VIEW FILTER

    if (currentView === "today") {

        filteredTasks = filteredTasks.filter(
            task => task.dueDate === getToday()
        );

    } else if (currentView === "upcoming") {

        filteredTasks = filteredTasks.filter(
            task =>
                !task.completed &&
                task.dueDate &&
                task.dueDate > getToday()
        );

    } else if (currentView === "pending") {

        filteredTasks = filteredTasks.filter(
            task => !task.completed
        );

    } else if (currentView === "completed") {

        filteredTasks = filteredTasks.filter(
            task => task.completed
        );

    }


    // SEARCH FILTER

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    if (searchText) {

        filteredTasks = filteredTasks.filter(
            task => task.title.toLowerCase().includes(searchText)
        );

    }


    // CATEGORY FILTER

    if (categoryFilter.value !== "all") {

        filteredTasks = filteredTasks.filter(
            task => task.category === categoryFilter.value
        );

    }


    // PRIORITY FILTER

    if (priorityFilter.value !== "all") {

        filteredTasks = filteredTasks.filter(
            task => task.priority === priorityFilter.value
        );

    }


    // UPDATE VIEW TITLE

    const titles = {

        all: "All Tasks",

        today: "Today's Tasks",

        upcoming: "Upcoming Tasks",

        pending: "Pending Tasks",

        completed: "Completed Tasks"

    };

    taskListTitle.textContent = titles[currentView];


    visibleTaskCount.textContent =
        `${filteredTasks.length} ${
            filteredTasks.length === 1 ? "task" : "tasks"
        }`;


    // EMPTY STATE

    if (filteredTasks.length === 0) {

        const empty = document.createElement("div");

        empty.className = "empty-message";

        const emptyIcon = document.createElement("div");
        emptyIcon.className = "empty-icon";
        emptyIcon.textContent = "✦";

        const heading = document.createElement("h3");
        heading.textContent = searchText
            ? "No matching tasks found"
            : "Your workspace is clear!";

        const message = document.createElement("p");
        message.textContent = searchText
            ? "Try a different search or filter."
            : "Add a task or choose another view.";

        empty.append(emptyIcon, heading, message);

        taskList.appendChild(empty);

        updateDashboard();

        return;

    }


    // CREATE TASK CARDS

    filteredTasks.forEach(task => {

        const card = document.createElement("div");

        card.className = "task-item";

        if (task.completed) {
            card.classList.add("completed");
        }


        // CHECKBOX

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.setAttribute(
            "aria-label",
            "Mark task as completed"
        );

        checkbox.addEventListener("change", () => {

            toggleTask(task.id);

        });


        // TASK INFORMATION

        const info = document.createElement("div");

        info.className = "task-info";


        const title = document.createElement("h4");

        title.textContent = task.title;


        const date = document.createElement("p");

        date.textContent = "Due: " + formatDate(task.dueDate);

        if (isOverdue(task)) {

            date.textContent += " • Overdue";

        }


        // CATEGORY AND PRIORITY TAGS

        const meta = document.createElement("div");

        meta.className = "task-meta";


        const category = document.createElement("span");

        category.className = "task-tag";

        category.textContent = task.category;


        const priority = document.createElement("span");

        priority.className =
            "task-tag priority-" + task.priority.toLowerCase();

        priority.textContent = task.priority + " Priority";


        meta.append(category, priority);

        info.append(title, date, meta);


        // ACTION BUTTONS

        const actions = document.createElement("div");

        actions.className = "task-actions";


        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {

            editTask(task.id);

        });


        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            deleteTask(task.id);

        });


        actions.append(editButton, deleteButton);


        card.append(checkbox, info, actions);

        taskList.appendChild(card);

    });


    updateDashboard();

}


// TOGGLE TASK COMPLETION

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


// EDIT TASK

function editTask(id) {

    const task = tasks.find(
        task => task.id === id
    );

    if (!task) return;


    const newTitle = prompt(
        "Edit your task:",
        task.title
    );


    if (newTitle === null) return;


    const updatedTitle = newTitle.trim();


    if (!updatedTitle) {

        alert("Task description cannot be empty.");

        return;

    }


    tasks = tasks.map(item => {

        if (item.id === id) {

            return {
                ...item,
                title: updatedTitle
            };

        }

        return item;

    });


    saveTasks();

    displayTasks();

}


// DELETE TASK

function deleteTask(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this task?"
    );


    if (!confirmed) return;


    tasks = tasks.filter(
        task => task.id !== id
    );


    saveTasks();

    displayTasks();

}


// SIDEBAR NAVIGATION

document.querySelectorAll(".nav-item").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".nav-item").forEach(item => {

            item.classList.remove("active");

        });


        button.classList.add("active");

        currentView = button.dataset.view;

        displayTasks();

    });

});


// SEARCH EVENT

searchInput.addEventListener("input", displayTasks);


// CATEGORY FILTER EVENT

categoryFilter.addEventListener("change", displayTasks);


// PRIORITY FILTER EVENT

priorityFilter.addEventListener("change", displayTasks);


// ADD TASK EVENT

taskForm.addEventListener("submit", addTask);


// INITIALISE APPLICATION

displayCurrentDate();

displayTasks();

