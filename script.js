let taskTitle = document.getElementById('taskInput').value;
let newTask = { id: Date.now(), title: taskTitle, completed: false };
tasks.push(newTask);
document.getElementById('taskInput').value = '';
taskList.innerHTML = '';
let filteredTasks = tasks;
if (filter === 'completed') filteredTasks = tasks.filter(t => t.completed);
if (filter === 'pending') filteredTasks = tasks.filter(t => !t.completed);
taskItem.className = task.completed ? 'text-decoration-line-through' : '';
taskItem.textContent = task.title;
taskItem.addEventListener('click', () => {
  task.completed = !task.completed;
  renderTasks(filter);
});
editButton.addEventListener('click', (e) => {
  e.stopPropagation();
  let newTitle = prompt('Edit task:', task.title);
  if (newTitle && newTitle.trim() !== '') {
    task.title = newTitle.trim();
    renderTasks(filter);
  }
});
removeButton.addEventListener('click', (e) => {
  e.stopPropagation();
  tasks = tasks.filter(t => t.id !== task.id);
  renderTasks(filter);
});
document.getElementById('filterTasks').addEventListener('change', (e) => {
  renderTasks(e.target.value);
});
