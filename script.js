function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task.");
    return;
  }

  const list = document.getElementById("taskList");

  const listItem = document.createElement("li");
  listItem.textContent = task;

  list.appendChild(listItem);

  input.value = ""; // clear input
}
