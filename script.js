// list to hold tasks
let tasks = [];

// get DOM elements
let form = document.getElementById('addTaskForm');
let input = document.getElementById('taskInput');
let list = document.getElementById('taskList');
let filter = document.getElementById('filterTasks');

// add new task
form.addEventListener('submit', function(e) {
  e.preventDefault();
  let txt = input.value.trim();
  if (!txt) return;

  tasks.push({ id: Date.now(), title: txt, done: false });
  input.value = '';
  showTasks();
});

// show tasks
function showTasks() {
  list.innerHTML = '';
  let f = filter.value;

  let filtered = tasks.filter(t => {
    if (f === 'all') return true;
    if (f === 'completed') return t.done;
    if (f === 'pending') return !t.done;
  });

  filtered.forEach(t => {
    let li = document.createElement('li');
    li.textContent = t.title;
    if (t.done) li.classList.add('completed');

    // toggle done
    li.addEventListener('click', function() {
      t.done = !t.done;
      showTasks();
    });

    // edit button
    let editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit';
    editBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      let newTitle = prompt('Edit task:', t.title);
      if (newTitle && newTitle.trim() !== '') {
        t.title = newTitle.trim();
        showTasks();
      }
    });

    // remove button
    let rmBtn = document.createElement('button');
    rmBtn.textContent = 'Remove';
    rmBtn.className = 'remove';
    rmBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      tasks = tasks.filter(task => task.id !== t.id);
      showTasks();
    });

    li.appendChild(editBtn);
    li.appendChild(rmBtn);
    list.appendChild(li);
  });
}

// filter tasks
filter.addEventListener('change', showTasks);

// initial render
showTasks();
