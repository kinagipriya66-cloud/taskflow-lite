
/* ==============================
   TaskFlow Lite - Validation Module
================================ */

export const validateTask = (taskText) => {

    // Check empty input
    if (!taskText || taskText.trim() === "") {
        return {
            valid: false,
            message: "Please enter a task description."
        };
    }

    // Check maximum length
    if (taskText.trim().length > 120) {
        return {
            valid: false,
            message: "Task cannot exceed 120 characters."
        };
    }

    // If all checks pass
    return {
        valid: true,
        message: ""
    };
};
