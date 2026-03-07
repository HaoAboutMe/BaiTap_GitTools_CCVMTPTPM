function EditTask(li) {
  let newText = prompt("Edit task");

  li.firstChild.textContent = newText;
}
