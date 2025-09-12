document.addEventListener('DOMContentLoaded', () => {
    // list of tasks
    let tasks = [];

    // get elements
    let form = document.getElementById('addTaskForm');
    let input = document.getElementById('taskInput');
    let list = document.getElementById('taskList');
    let filter = document.getElementById('filterTasks');

    // Add task
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let t = input.value.trim();
        if (!t) return;

        let newTask = { id: Date.now(), title: t, completed: false };
        tasks.push(newTask);

        input.value = ''; // clear input
        renderTasks();
    });

    // Render tasks
    function renderTasks(f = 'all') {
        list.innerHTML = '';

        let filtered = tasks.filter(task => {
            if (f === 'all') return true;
            if (f === 'completed') return task.completed;
            if (f === 'pending') return !task.completed;
        });

        filtered.forEach(task => {
            let li = document.createElement('li');
            li.textContent = task.title;
            li.className = task.completed ? 'text-decoration-line-through' : '';

            // toggle completion
            li.addEventListener('click', () => {
                task.completed = !task.completed;
                renderTasks(f);
            });

            // edit button
            let editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'btn btn-secondary btn-sm float-end';
            editBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                let newTitle = prompt('Edit task:', task.title);
                if (newTitle && newTitle.trim() !== '') {
                    task.title = newTitle.trim();
                    renderTasks(f);
                }
            });

            // remove button
            let rmBtn = document.createElement('button');
            rmBtn.textContent = 'Remove';
            rmBtn.className = 'btn btn-danger btn-sm float-end me-2';
            rmBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                tasks = tasks.filter(t => t.id !== task.id);
                renderTasks(f);
            });

            li.appendChild(editBtn);
            li.appendChild(rmBtn);
            list.appendChild(li);
        });
    }

    // filter tasks
    filter.addEventListener('change', (e) => renderTasks(e.target.value));

    // initial load
    renderTasks();
});
