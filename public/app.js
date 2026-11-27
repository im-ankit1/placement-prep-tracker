const taskForm = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const taskCategory = document.getElementById("taskCategory");
const taskList = document.getElementById("taskList");
const filterTasks = document.getElementById("filterTasks");
const statusMessage = document.getElementById("statusMessage");

let tasks = [];

// GET request: ask the Express backend for all saved tasks.
async function loadTasks() {
  try {
    const response = await fetch("/api/tasks");
    if (!response.ok) throw new Error("Could not load tasks");
    tasks = await response.json();
    renderTasks();
    statusMessage.textContent = "";
  } catch (error) {
    statusMessage.textContent = "Server not responding. Start it with npm start.";
  }
}

function updateStats() {
  const completed = tasks.filter(task => task.completed).length;
  document.getElementById("totalCount").textContent = tasks.length;
  document.getElementById("doneCount").textContent = completed;
  document.getElementById("pendingCount").textContent = tasks.length - completed;
  const percent = tasks.length === 0 ? 0 : Math.round(completed / tasks.length * 100);
  document.getElementById("progressPercent").textContent = percent + "%";
}

function renderTasks() {
  taskList.innerHTML = "";
  const filter = filterTasks.value;
  const visibleTasks = tasks.filter(task => {
    if (filter === "pending") return !task.completed;
    if (filter === "done") return task.completed;
    return true;
  });

  document.getElementById("emptyMessage").style.display = visibleTasks.length ? "none" : "block";

  visibleTasks.forEach(task => {
    const row = document.createElement("div");
    row.className = "task-row";

    const main = document.createElement("div");
    main.className = "task-main";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => updateTask(task.id, checkbox.checked));

    const textBox = document.createElement("div");
    const name = document.createElement("div");
    name.className = "task-name" + (task.completed ? " done" : "");
    name.textContent = task.name;

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = task.category;

    textBox.appendChild(name);
    textBox.appendChild(category);
    main.appendChild(checkbox);
    main.appendChild(textBox);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    row.appendChild(main);
    row.appendChild(deleteButton);
    taskList.appendChild(row);
  });
  updateStats();
}

// POST request: send a new task to the backend.
taskForm.addEventListener("submit", async event => {
  event.preventDefault();
  const name = taskName.value.trim();
  if (!name) return;

  try {
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, category: taskCategory.value })
    });
    if (!response.ok) throw new Error("Could not add task");
    taskForm.reset();
    statusMessage.textContent = "Task added.";
    await loadTasks();
  } catch (error) {
    statusMessage.textContent = "Could not add task. Check the server.";
  }
});

// PATCH request: update a task's completed status.
async function updateTask(id, completed) {
  try {
    const response = await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: completed })
    });
    if (!response.ok) throw new Error("Could not update task");
    await loadTasks();
  } catch (error) {
    statusMessage.textContent = "Could not update task.";
  }
}

// DELETE request: remove a task from the server.
async function deleteTask(id) {
  try {
    const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Could not delete task");
    await loadTasks();
  } catch (error) {
    statusMessage.textContent = "Could not delete task.";
  }
}

filterTasks.addEventListener("change", renderTasks);
loadTasks();
