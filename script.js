document.addEventListener("DOMContentLoaded", function() {
  let tasks = [];
  let input = document.getElementById("taskInput");
  let addBtn = document.getElementById("addButton");
  let list = document.getElementById("taskList");
  let filter = document.getElementById("filter");

  // add task
  addBtn.addEventListener("click", function() {
    let txt = input.value.trim();
    if (!txt) return;

    tasks.push({ id: Date.now(), title: txt, done: false });
    input.value = "";
    showTasks();
  });

  // show tasks
  function showTasks() {
    list.innerHTML = "";
