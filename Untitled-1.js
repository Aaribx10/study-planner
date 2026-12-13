const themeToggleBtn = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme") || "light";


function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggleBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}


applyTheme(savedTheme);


themeToggleBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});


const form = document.querySelector("#task-form");
const nameInput = document.querySelector("#task-name");
const subjectInput = document.querySelector("#task-subject");
const dateInput = document.querySelector("#task-date");
const subjectFilter = document.querySelector("#subject-filter");
const clearCompletedBtn = document.querySelector("#clear-completed");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const progressText = document.querySelector("#progress-text");
const progressFill = document.querySelector("#progress-fill");

// Set default date input to today
dateInput.valueAsDate = new Date();


// Load tasks (supports migrating old tasks without subject/id)
let tasks = (JSON.parse(localStorage.getItem("tasks")) || []).map((t, index) => ({
  id: t.id || Date.now() + index,
  name: t.name,
  subject: t.subject || "General",
  date: t.date,
  done: Boolean(t.done)
}));


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);


  progressText.textContent = `${completed} / ${total} (${percent}%)`;
  progressFill.style.width = `${percent}%`;
}


function isOverdue(dateString, isDone) {
  if (isDone) return false;
  const today = new Date().toISOString().split("T")[0];
  return dateString < today;
}


function render() {
  saveTasks();
  updateProgress();
  list.innerHTML = "";


  // Sort by due date (earliest first), pushing completed tasks to the bottom
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return a.date.localeCompare(b.date);
  });


  // Apply subject filter
  const selectedSubject = subjectFilter.value;
  const filteredTasks = selectedSubject === "ALL"
    ? sortedTasks
    : sortedTasks.filter((t) => t.subject === selectedSubject);


  // Toggle empty state message
  if (filteredTasks.length === 0) {
    emptyState.classList.add("visible");
  } else {
    emptyState.classList.remove("visible");
  }


  for (const task of filteredTasks) {
    const item = document.createElement("li");
    item.className = `task-item ${task.done ? "done" : ""}`;


    // Left side: Task info
    const infoDiv = document.createElement("div");
    infoDiv.className = "task-info";


    const titleRow = document.createElement("div");
    titleRow.className = "task-title-row";


    const badge = document.createElement("span");
    badge.className = `badge badge-${task.subject}`;
    badge.textContent = task.subject;


    const nameSpan = document.createElement("span");
    nameSpan.className = "task-name";
    nameSpan.textContent = task.name;


    titleRow.append(badge, nameSpan);


    const dateSpan = document.createElement("span");
    const overdue = isOverdue(task.date, task.done);
    dateSpan.className = `task-date ${overdue ? "overdue" : ""}`;
    dateSpan.textContent = overdue ? `Overdue: ${task.date}` : `Due: ${task.date}`;


    infoDiv.append(titleRow, dateSpan);


    // Right side: Action buttons
    const actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";


    const doneButton = document.createElement("button");
    doneButton.className = "action-btn";
    doneButton.textContent = task.done ? "Undo" : "Done";
    doneButton.addEventListener("click", () => {
      task.done = !task.done;
      render();
    });


    const deleteButton = document.createElement("button");
    deleteButton.className = "action-btn delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });


    actionsDiv.append(doneButton, deleteButton);
    item.append(infoDiv, actionsDiv);
    list.append(item);
  }
}


form.addEventListener("submit", (event) => {
  event.preventDefault();
  const trimmedName = nameInput.value.trim();
  if (!trimmedName) return;


  tasks.push({
    id: Date.now(),
    name: trimmedName,
    subject: subjectInput.value,
    date: dateInput.value,
    done: false
  });


  nameInput.value = "";
  render();
});


subjectFilter.addEventListener("change", render);


clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  render();
});


// Initial render
render();
const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;


const timeText = document.querySelector("#time");
const focusModeBtn = document.querySelector("#focus-mode-btn");
const breakModeBtn = document.querySelector("#break-mode-btn");


let currentMode = "focus"; // "focus" or "break"
let secondsLeft = FOCUS_SECONDS;
let timer = null;
let endTime = 0;


function playChime() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5 note
    gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.8);
  } catch (e) {
    // Fallback if browser blocks autoplay audio
  }
}


function showTime() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  const formatted = `${m}:${s}`;
  timeText.textContent = formatted;
  document.title = `${formatted} - ${currentMode === "focus" ? "Focus" : "Break"} | Study Planner`;
}


function stopTimer() {
  clearInterval(timer);
  timer = null;
}


function switchMode(mode) {
  stopTimer();
  currentMode = mode;
  secondsLeft = mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;


  if (mode === "focus") {
    focusModeBtn.classList.add("active");
    breakModeBtn.classList.remove("active");
    document.body.classList.remove("break-active");
  } else {
    breakModeBtn.classList.add("active");
    focusModeBtn.classList.remove("active");
    document.body.classList.add("break-active");
  }


  showTime();
}


function tick() {
  secondsLeft = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  showTime();


  if (secondsLeft === 0) {
    stopTimer();
    playChime();
    if (currentMode === "focus") {
      alert("Focus session complete! Switching to a 5-minute break.");
      switchMode("break");
    } else {
      alert("Break is over! Ready for another 25-minute focus session?");
      switchMode("focus");
    }
  }
}


focusModeBtn.addEventListener("click", () => switchMode("focus"));
breakModeBtn.addEventListener("click", () => switchMode("break"));


document.querySelector("#start").addEventListener("click", () => {
  // Fixed bug: using logical OR (||) instead of bitwise OR (|)
  if (timer || secondsLeft === 0) return;
  endTime = Date.now() + secondsLeft * 1000;
  timer = setInterval(tick, 250);
});


document.querySelector("#pause").addEventListener("click", () => {
  if (!timer) return;
  tick();
  stopTimer();
});


document.querySelector("#reset").addEventListener("click", () => {
  stopTimer();
  secondsLeft = currentMode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
  showTime();
});


// Initialize timer display
showTime();

