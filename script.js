let tasks = [];
function RenderTasks() {
  let list = document.getElementById("taskList");
  tasks.forEach(function (task) {
    let li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);
  });
}
