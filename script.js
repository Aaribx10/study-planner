const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

const form = document.querySelector("#task-form");
const nameInput = document.querySelector("#task-name");
const subjectInput = document.querySelector("#task-subject");
const dateInput = document.querySelector("#task-date");
const subjectFilter = document.querySelector("#subject-filter");
const list = document.querySelector("#task-list");
const progressBar = document.querySelector("#progress-bar");
const progressText = document.querySelector("#progress-text");
const themeToggle = document.querySelector("#theme-toggle");

const timeText = document.querySelector("#time");
const focusModeBtn = document.querySelector("#focus-mode");
const breakModeBtn = document.querySelector("#break-mode");
const startBtn = document.querySelector("#start");
const pauseBtn = document.querySelector("#pause");
const resetBtn = document.querySelector("#reset");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let selectedSubject = "All";

let mode = "focus";
let secondsLeft = FOCUS_SECONDS;
let timer = null;
let endTime = 0;

function applySavedTheme() {
  const savedTheme = localStorage.getItem("theme");
  const isDark = savedTheme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
});

function updateSubjectFilterOptions() {
  const subjects = [...new Set(tasks.map((t) => t.subject).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );
  if (selectedSubject !== "All" && !subjects.includes(selectedSubject)) {
    selectedSubject = "All";
  }

  subjectFilter.innerHTML = `<option value="All">All</option>`;
  for (const subj of subjects) {
    const option = document.createElement("option");
    option.value = subj;
    option.textContent = subj;
    subjectFilter.append(option);
  }
  subjectFilter.value = selectedSubject;
}

function updateProgress() {
  const total = tasks.length;
  const doneCount = tasks.filter((t) => t.done).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${doneCount} / ${total} tasks done (${percent}%)`;
}

function render() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  updateSubjectFilterOptions();
  updateProgress();

  list.innerHTML = "";
  const sortedTasks = [...tasks].sort((a, b) => a.date.localeCompare(b.date));
  const visibleTasks =
    selectedSubject === "All"
      ? sortedTasks
      : sortedTasks.filter((t) => t.subject === selectedSubject);

  for (const task of visibleTasks) {
    const item = document.createElement("li");
    if (task.done) item.classList.add("done");

    const info = document.createElement("div");
    info.className = "task-info";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.name;

    const meta = document.createElement("span");
    meta.className = "task-meta";
    meta.textContent = `${task.subject} • Due ${task.date}`;

    info.append(title, meta);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const doneButton = document.createElement("button");
    doneButton.type = "button";
    doneButton.textContent = task.done ? "Undo" : "Done";
    doneButton.addEventListener("click", () => {
      task.done = !task.done;
      render();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((t) => t !== task);
      render();
    });

    actions.append(doneButton, deleteButton);
    item.append(info, actions);
    list.append(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const subject = subjectInput.value.trim();
  const date = dateInput.value;
  if (!name || !subject || !date) return;

  tasks.push({ name, subject, date, done: false });
  form.reset();
  render();
});

subjectFilter.addEventListener("change", () => {
  selectedSubject = subjectFilter.value;
  render();
});

function showTime() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  timeText.textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function setMode(newMode) {
  stopTimer();
  mode = newMode;
  secondsLeft = mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
  focusModeBtn.classList.toggle("active-mode", mode === "focus");
  breakModeBtn.classList.toggle("active-mode", mode === "break");
  showTime();
}

function tick() {
  secondsLeft = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  showTime();
  if (secondsLeft === 0) {
    stopTimer();
    alert(mode === "focus" ? "Time for a 5-minute break!" : "Break over! Ready to focus?");
  }
}

focusModeBtn.addEventListener("click", () => setMode("focus"));
breakModeBtn.addEventListener("click", () => setMode("break"));

startBtn.addEventListener("click", () => {
  if (timer || secondsLeft === 0) return;
  endTime = Date.now() + secondsLeft * 1000;
  timer = setInterval(tick, 250);
});

pauseBtn.addEventListener("click", () => {
  if (!timer) return;
  tick();
  stopTimer();
});

resetBtn.addEventListener("click", () => {
  stopTimer();
  secondsLeft = mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
  showTime();
});

applySavedTheme();
showTime();
render();
