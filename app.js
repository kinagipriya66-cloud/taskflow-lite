/* ==============================
   TaskFlow Lite - Main Application
================================ */

import { saveTasks, loadTasks } from "./modules/storage.js";
import { validateTask } from "./modules/validation.js";
import { renderTasks, renderStats } from "./modules/render.js";

// Get HTML elements
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const errorMessage = document.getElementById("error-message");
const filterButtons = document.querySelectorAll("[data-filter]");
const themeToggle = document.getElementById("theme-toggle");

// Application state
let tasks = loadTasks();
let currentFilter = "all";

// Save tasks and refresh the page
const updateApp = () => {
    saveTasks(tasks);
    renderTasks(tasks, taskList, currentFilter);
    renderStats(tasks);
};

// Display validation messages
const showMessage = (message) => {
    errorMessage.textContent = message;
};

// Real-time task input validation
taskInput.addEventListener("input", () => {

    if (taskInput.value.length === 0) {
        showMessage("");
        return;
    }

    const validation = validateTask(taskInput.value);

    showMessage(validation.valid ? "" : validation.message);
});

// Add a new task
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskText = taskInput.value.trim();
    const validation = validateTask(taskText);

    if (!validation.valid) {
        showMessage(validation.message);
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    taskInput.value = "";
    showMessage("");

    updateApp();
});

// Handle task actions using event delegation
taskList.addEventListener("click", (event) => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const taskItem = button.closest(".task-item");

    if (!taskItem) return;

    const taskId = taskItem.dataset.id;

    const action = button.dataset.action;

    const task = tasks.find(item => item.id === taskId);

    if (!task) return;

    // Complete or undo task
    if (action === "toggle") {
        task.completed = !task.completed;
    }

    // Edit task
    else if (action === "edit") {

        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null) return;

        const validation = validateTask(updatedText);

        if (!validation.valid) {
            alert(validation.message);
            return;
        }

        task.text = updatedText.trim();
    }

    // Delete task
    else if (action === "delete") {

        const confirmDelete = confirm("Are you sure you want to delete this task?");

        if (!confirmDelete) return;

        tasks = tasks.filter(item => item.id !== taskId);
    }

    updateApp();
});

// Filter tasks
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(filterButton => {
            const isActive = filterButton === button;

            filterButton.classList.toggle("active", isActive);
            filterButton.setAttribute("aria-pressed", isActive);
        });

        updateApp();
    });
});

// Dark and light mode
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Initial display
updateApp();