// Task array and filter state
let tasks = [];
let currentFilter = 'all';

// Get DOM elements
const addTaskForm = document.getElementById('addTaskForm');
const taskTitleInput = document.getElementById('taskTitle');
const taskList = document.getElementById('taskList');
const filterTasks = document.getElementById('filterTasks');

// 👉 Step 1: Add Task
addTaskForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const title = taskTitleInput.value.trim();
    if (title === '') return;

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    taskTitleInput.value = '';
    renderTasks();
});

// 👉 Step 2: Render Tasks
function renderTasks() {
    taskList.innerHTML = '';

    let filteredTasks = tasks;
    if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (currentFilter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        if (task.completed) {
            li.classList.add('text-decoration-line-through');
        }

        li.textContent = task.title;

        // ✅ Toggle completion on click
        li.addEventListener('click', function () {
            task.completed = !task.completed;
            renderTasks();
        });

        // ✅ Edit button
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.className = 'btn btn-sm btn-warning me-2';
        editBtn.addEventListener('click', function (e) {
            e.stopPropagation(); // prevent triggering completion toggle
            const newTitle = prompt('Edit task title:', task.title);
            if (newTitle !== null && newTitle.trim() !== '') {
                task.title = newTitle.trim();
                renderTasks();
            }
        });

        // ✅ Remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'btn btn-sm btn-danger';
        removeBtn.addEventListener('click', function (e) {
            e.stopPropagation(); // prevent triggering completion toggle
            tasks = tasks.filter(t => t.id !== task.id);
            renderTasks();
        });

        const btnGroup = document.createElement('div');
        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(removeBtn);

        li.appendChild(btnGroup);
        taskList.appendChild(li);
    });
}

// 👉 Step 3: Handle Filter Change
filterTasks.addEventListener('change', function () {
    currentFilter = filterTasks.value;
    renderTasks();
});

// Initial render
renderTasks();
