document.addEventListener("DOMContentLoaded", function() {
  let addBtn = document.getElementById("addButton");
  let input = document.getElementById("taskInput");
  let list = document.getElementById("taskList");

  addBtn.onclick = function() {
    let txt = input.value.trim();
    console.log("Adding task:", txt); // just to check if it's working

    if (txt.length > 0) {
      let li = document.createElement("li");
      li.innerText = txt;

      let delBtn = document.createElement("button");
      delBtn.innerText = "Remove";
      delBtn.onclick = function() {
        list.removeChild(li);
      };

      li.appendChild(delBtn);
      list.appendChild(li);

      input.value = "";


      let addBtn = document.getElementById("addButton");

    }
  };
});


