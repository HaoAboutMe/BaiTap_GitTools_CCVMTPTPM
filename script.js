function DeleteTask(button) {
  let li = button.parentElement;

  if (confirm("Delete this task?")) {
    li.remove();
  }
}
