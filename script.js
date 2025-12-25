const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");
const form = document.getElementById("todoForm");

// Add task on Enter key OR button click
form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload
  addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    error.textContent = "Task cannot be empty!";
    return;
  }

  // Check duplicate tasks
  const tasks = document.querySelectorAll("li span");
  for (let task of tasks) {
    if (task.textContent.toLowerCase() === taskText.toLowerCase()) {
      error.textContent = "Task already exists!";
      return;
    }
  }

  error.textContent = "";

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;
  span.onclick = () => li.classList.toggle("completed");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}
