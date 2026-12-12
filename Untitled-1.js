const form = document.querySelector("#task-form");
const nameInput = document.querySelector("#task-name");
const dateInput = document.querySelector("#task-date");
const list = document.querySelector("#task-list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function render() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  list.innerHTML = "";
  tasks.sort((a, b) => a.date.localeCompare(b.date));
  for (const task of tasks) {
    const item = document.createElement("li");
    item.textContent = `${task.name} (due ${task.date})`;
    if (task.done) item.classList.add("done");

const doneButton = document.createElement("button");
doneButton.textContent = task.done ? "Undo" : "Done";
doneButton.addEventListener("click", () => {
  task.done = !task.done;
  render();
});

const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
deleteButton.addEventListener("click", () => {
  tasks = tasks.filter((t) => t !== task);
  render();
});

item.append(" ", doneButton, " ", deleteButton);
    list.append(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stops the page reloading
  tasks.push({ name: nameInput.value, date: dateInput.value, done: false });
  form.reset();
  render();
});
render();
const timeText = document.querySelector("#time");
let secondsLeft = 25 * 60;
let timer = null;
let endTime = 0;

function showTime() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  timeText.textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function tick() {
  secondsLeft = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  showTime();
  if (secondsLeft === 0) {
    stopTimer();
    alert("Time for a break!");
  }
}

document.querySelector("#start").addEventListener("click", () => {
  if (timer | secondsLeft === 0) return;
  endTime = 	Date.now() + secondsLeft * 1000;
  timer = setInterval(tick, 250);
});

document.querySelector("#pause").addEventListener("click", () => {
  if (!timer) return;
  tick();
  stopTimer();
});

document.querySelector("#reset").addEventListener("click", () => {
  stopTimer();
  secondsLeft = 25 * 60;
  showTime();
});
