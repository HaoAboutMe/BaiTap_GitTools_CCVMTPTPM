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
