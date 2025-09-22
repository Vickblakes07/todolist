const taskInput = document.getElementById("taskInput");
const tasksEl = document.getElementById("tasks");
const loadingEl = document.getElementById("loading");

function fakeSaveTask(taskText) {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      resolve(taskText);
    }, 1000);
  });
}

async function addTask() {
  const taskText = taskInput.value.trim();

  if (!taskText) return;

  loadingEl.textContent = "Saving task...";
  
  try {
    const savedTask = await fakeSaveTask(taskText);

    const taskEl = document.createElement("div");
    taskEl.className = "task";
    taskEl.textContent = savedTask;
    tasksEl.appendChild(taskEl);

    taskInput.value = "";
  } catch (err) {
    console.error("Error saving task:", err);
  } finally {
    loadingEl.textContent = "";
  }
}
