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
    tasks.push(newTask); // Add task to array
    renderTasks();       // Update the UI
}

// Function: Edit Task
function editTask(id, newTitle) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.title = newTitle;
        renderTasks(); // Refresh the task list
    }
}

// Function: Remove Task
function removeTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks(); // Refresh the task list
}

// Function: Toggle Task Completion
function toggleTaskCompletion(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks(); // Refresh the task list
    }
}

// Function: Render Tasks to UI
function renderTasks(filter = 'all') {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; // Clear existing tasks

    let filteredTasks = tasks;
    if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (filter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach(task => {
        // Create list item for each task
        const taskItem = document.createElement('li');
        taskItem.className = 'list-group-item';
        taskItem.textContent = task.title;

        // Apply strikethrough style if completed
        if (task.completed) {
            taskItem.classList.add('text-decoration-line-through');
        }

        // Edit Button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'btn btn-secondary btn-sm float-end';
        editButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent toggle when editing
            const newTitle = prompt('Enter new title:', task.title);
            if (newTitle && newTitle.trim() !== '') {
                editTask(task.id, newTitle);
            }
        });

        // Remove Button
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.className = 'btn btn-danger btn-sm float-end me-2';
        removeButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent toggle when removing
            removeTask(task.id);
        });

        // Append buttons to task item
        taskItem.appendChild(editButton);
        taskItem.appendChild(removeButton);

        // Toggle completion when clicking on task item
        taskItem.addEventListener('click', () => toggleTaskCompletion(task.id));

        // Add task item to task list in DOM
        taskList.appendChild(taskItem);
    });
}

// Event Listener: Filter Tasks
document.getElementById('filterTasks').addEventListener('change', function (event) {
    renderTasks(event.target.value);
});

// Initial render
renderTasks();
