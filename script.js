    // render tasks
    function renderTasks(filterOption = 'all') {
        list.innerHTML = ''; // clear current list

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

            // toggle completion on click
            li.addEventListener('click', () => toggleTaskCompletion(t.id));

            // edit button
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

            // remove button
            let rmBtn = document.createElement('button');
            rmBtn.textContent = 'Remove';
            rmBtn.className = 'btn btn-danger btn-sm float-end me-2';
            rmBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                removeTask(t.id);
            });

            li.appendChild(editBtn);
            li.appendChild(rmBtn);
            list.appendChild(li);
        });
    }

    // filter tasks
    filter.addEventListener('change', (e) => renderTasks(e.target.value));

    // initial render
    renderTasks();
});


