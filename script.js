// list of tasks
let tasks = [];

// form submit listener
document.getElementById('addTaskForm').addEventListener('submit', function(event) {
    event.preventDefault(); // stop page refresh

    // grab task title from input
    let taskTitle = document.getElementById('taskInput').value.trim();
    if (taskTitle === '') return;

    // add new task
    addTask(taskTitle);

    // clear input
    document.getEl
