
let tasks = [];


function RenderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(function (task) {
    let li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);
  });
function AddTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  if (taskText === "") {
    alert("Enter task");
    return;
  }

  let li = document.createElement("li");
  li.textContent = taskText;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
function AddTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  let li = document.createElement("li");
  li.textContent = taskText;

  document.getElementById("taskList").appendChild(li);
}
