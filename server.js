const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data", "tasks.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readTasks() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

// GET: send all tasks to the browser.
app.get("/api/tasks", (req, res) => {
  res.json(readTasks());
});

// POST: add one new task.
app.post("/api/tasks", (req, res) => {
  const name = String(req.body.name || "").trim();
  const category = String(req.body.category || "Other").trim();

  if (!name) {
    return res.status(400).json({ message: "Task name is required." });
  }

  const tasks = readTasks();
  const newTask = {
    id: Date.now().toString(),
    name: name,
    category: category,
    completed: false
  };

  tasks.push(newTask);
  saveTasks(tasks);
  res.status(201).json(newTask);
});

// PATCH: update whether a task is completed.
app.patch("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const task = tasks.find(item => item.id === req.params.id);

  if (!task) return res.status(404).json({ message: "Task not found." });

  task.completed = Boolean(req.body.completed);
  saveTasks(tasks);
  res.json(task);
});

// DELETE: remove a task.
app.delete("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const remainingTasks = tasks.filter(item => item.id !== req.params.id);

  if (remainingTasks.length === tasks.length) {
    return res.status(404).json({ message: "Task not found." });
  }

  saveTasks(remainingTasks);
  res.json({ message: "Task deleted successfully." });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
