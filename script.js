// start with an empty array for tasks
let tasks = [];

document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded!');

    // grab the elements from the page
    let form = document.getElementById('addTaskForm');
    let input = document.getElementById('taskTitle'); // matches HTML
    let list = document.getElementById('taskList');
    let filter = document.getElementById('filterTasks');

    // check if elements exist
    if (!form) console.error('Form not found!');
    if (!input) console.error('Input not found!');
    if (!list) console.error('Task list not found!');
    if (!filter) console.error('Filter dropdown not found!');

    // add task when form is submitted
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        console
