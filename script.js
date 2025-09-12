let tasks = [];

document.addEventListener('DOMContentLoaded', () => {

    let form = document.getElementById('addTaskForm');
    let input = document.getElementById('taskTitle'); // <-- match your HTML
    let list = document.getElementById('taskList');
    let filter = document.getElementById('filterTasks');

    // Add task on form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let title = input.value.trim();
        if (title === '') return;

        addTask(title);
        input.value = ''; // clear input
    });

    function addTask(title) {
        let newTask = {
            id: Date.now(),
            title: title,
            completed: false
        };
        tasks.push(newTask);
        renderTasks();
    }

    function editTask(id, newTitle) {
        let task = tasks.find(t => t.id === id);
        if (task) {
            task.title = newTitle;
            renderTasks();
        }
    }

    function removeTask(id) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
    }

    function toggleTaskCompletion(id) {
        let task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            renderTasks();
        }
    }

    function renderTasks(filterOption = 'all') {
        list.innerHTML = '';

        let filteredTasks = tasks;
        if (filterOption === 'completed') {
            filteredTasks = tasks.filter(t => t.completed);
        } else if (filterOption === 'pending') {
            filteredTasks = tasks.filter(t => !t.completed);
        }

        filteredTasks.forEach(t => {
            let li = document.createElement('li');
            li.textContent = t.title;
            li.className = t.completed ? 'text-decoration-line-through list-group-item' : 'list-group-item';

            // Toggle completion on click
            li.addEventListener('click', () => toggleTaskCompletion(t.id));

            // Edit button
            let editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'btn btn-secondary btn-sm float-end';
            editBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                let newTitle = prompt('Edit task:', t.title);
                if (newTitle && newTitle.trim() !== '') {
                    editTask(t.id, newTitle.trim());
                }
            });

            // Remove button
            let rmBtn = document.createElement('button');
            rmBtn.textContent = 'Remove';
            rmBtn.className = 'btn btn-danger btn-sm float-end me-2';
            rmBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                removeTask(t.id);
            });
