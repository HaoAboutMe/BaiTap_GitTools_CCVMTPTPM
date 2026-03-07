function EditTask(li) {
  let newText = prompt("Edit task");

  if (newText !== "") {
    li.firstChild.textContent = newText;
  }
}
