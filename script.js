function EditTask(li) {
  let newText = prompt("Edit task");

  if (newText !== "") {
    li.firstChild.textContent = newText;
  }
}

function CompleteTask(li) {
    li.classList.toggle("done");
}

function DeleteTask(button) {
  let li = button.parentElement;

  if (confirm("Delete this task?")) {
    li.remove();
  }
}
let tasks = [];


function RenderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(function (task) {
    let li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);
  });
}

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
