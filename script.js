const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleTask(this)">${taskText}</span>
    <button onclick="removeTask(this)">🗑</button>
  `;

  taskList.appendChild(li);
  taskInput.value = "";
}

function toggleTask(task) {
  task.parentElement.classList.toggle("completed");
}

function removeTask(button) {
  button.parentElement.remove();
}
