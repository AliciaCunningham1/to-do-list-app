document.addEventListener("DOMContentLoaded", function() {
  let tasks = [];
  let input = document.getElementById("taskInput");
  let addBtn = document.getElementById("addButton");
  let list = document.getElementById("taskList");
  let filter = document.getElementById("filter");

  // add a task
  addBtn.addEventListener("click", function() {
    let txt = input.value.trim();
    if (!txt) return;

    let task = {
      id: Date.now(),
      title: txt,
      done: false
    };

    tasks.push(task);
    input.value = "";
    showTasks();
  });

  // show tasks
  function showTasks() {
    list.innerHTML = "";
    let f = filter.value;

    let filtered = tasks.filter(t => {
      if (f === "all") return true;
      if (f === "completed") return t.done;
      if (f === "pending") return !t.done;
    });

    filtered.forEach(t => {
      let li = document.createElement("li");
      li.textContent = t.title;
      if (t.done) li.style.textDecoration = "line-through";

      // toggle done
      li.addEventListener("click", function() {
        t.done = !t.done;
        showTasks();
      });

      // edit
      let edit = document.createElement("button");
      edit.textContent = "Edit";
      edit.style.marginLeft = "10px";
      edit.addEventListener("click", function(e) {
        e.stopPropagation();
        let newTitle = prompt("Edit task:", t.title);
        if (newTitle) t.title = newTitle.trim();
        showTasks();
      });

      // remove
      let rm = document.createElement("button");
      rm.textContent = "Remove";
      rm.style.marginLeft = "5px";
      rm.addEventListener("click", function(e) {
        e.stopPropagation();
        tasks = tasks.filter(task => task.id !== t.id);
        showTasks();
      });

      li.appendChild(edit);
      li.appendChild(rm);
      list.appendChild(li);
    });
  }

  // filter
  filter.addEventListener("change", showTasks);
});
