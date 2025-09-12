// start with an empty tasks array
let tasks = [];

// wait for the DOM to load before running
document.addEventListener('DOMContentLoaded', () => {

    // grab the elements
    let form = document.getElementById('addTaskForm');
    let input = document.getElementById('taskInput');
    let list = document.getElementById('taskList');
    let filter = document.getElementById('filterTasks');

    // form submit = add task
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let title = input.value.trim();
        if (title === '') return;

        addTask(title);
        input.value = ''; // clear input
    });

    // add task function
    function addTask(title) {
        let newTask = {
            id: Date.now(),
            title: title,
            completed: false
        };
        tasks.push(newTask);
        renderTasks();
    }

    // edit task
    function editTask(id, newTitle) {
        let task = tasks.find(t => t.id === id);
        if (task) {
            task.title = newTitle;
            renderTasks();
        }
    }

    // remove task
    function removeTask(id) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
    }

    // toggle completed
    function toggleTaskCompletion(id) {
        let task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            renderTasks();
        }

