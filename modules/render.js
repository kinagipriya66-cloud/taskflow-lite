/* ==============================
   TaskFlow Lite - Render Module
================================ */

// Create and display task items
export const renderTasks = (tasks, taskList, filter = "all") => {

    // Clear the existing list
    taskList.replaceChildren();

    // Apply selected filter
    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    // Show empty message
    if (filteredTasks.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty-state";
        emptyMessage.textContent = tasks.length === 0
            ? "No tasks yet. Add your first task!"
            : "No tasks found in this filter.";

        taskList.appendChild(emptyMessage);
        return;
    }

    // Create each task
    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";
        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.dataset.action = "toggle";
        completeButton.setAttribute(
            "aria-label",
            task.completed ? "Mark task active" : "Mark task completed"
        );

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";

        actions.append(
            completeButton,
            editButton,
            deleteButton
        );

        li.append(taskText, actions);
        taskList.appendChild(li);
    });
};

// Update task statistics
export const renderStats = (tasks) => {

    const totalCount = document.getElementById("total-count");
    const activeCount = document.getElementById("active-count");
    const completedCount = document.getElementById("completed-count");
    const taskCount = document.getElementById("task-count");

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const active = total - completed;

    totalCount.textContent = total;
    activeCount.textContent = active;
    completedCount.textContent = completed;
    taskCount.textContent = `${total} task(s)`;
};