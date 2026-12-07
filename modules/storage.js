
/* ==============================
   TaskFlow Lite - Storage Module
================================ */

// Save tasks in browser localStorage
export const saveTasks = (tasks) => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

// Load tasks from browser localStorage
export const loadTasks = () => {
    try {
        const savedTasks = localStorage.getItem("tasks");

        return savedTasks ? JSON.parse(savedTasks) : [];

    } catch (error) {
        console.error("Unable to load tasks:", error);
        return [];
    }
};
