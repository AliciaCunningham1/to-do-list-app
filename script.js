document.addEventListener("DOMContentLoaded", () => {
  const addButton = document.querySelector("#addButton");
  const taskInput = document.querySelector("#taskInput");
  const taskList = document.querySelector("#taskList");

  addButton.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
      const li = document.createElement("li");
      li.textContent = taskText;

      const removeButton = document.createElement("button");
      removeButton.textContent = "Remove";
      removeButton.addEventListener("click", () => {
        taskList.removeChild(li);
      });

      li.appendChild(removeButton);
      taskList.appendChild(li);

      taskInput.value = "";
    }
  });
});

