/*
 * JavaScript for To-Do List Assignment
 * Completed version with all functionality
 */

let tasks = []; // Array to hold all tasks

// Event Listener: Add New Task
document.getElementById('addTaskForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent default form submission

    // Get task title from input field
    const taskTitle = document.getElementById('taskTitle').value;

    if (taskTitle.trim() !== '') {
        // Add the new task to the tasks array
        addTask(taskTitle);

        // Clear the input field after adding
        document.getElementById('taskTitle').value = '';
    }
});

// Function: Add New Task
function addTask(title) {
    const newTask = {
        id: Date.now(), // Unique ID using timestamp
        title: title,
        completed: false
    };
    tasks.pu
