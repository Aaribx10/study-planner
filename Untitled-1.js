const form = document.querySelector("#task-form");
const nameInput = document.querySelector("#task-name");
const dateInput = document.querySelector("#task-date");
const list = document.querySelector("#task-list");
let tasks = [];

function render() {
  list.innerHTML = "";
  tasks.sort((a, b) => a.date.localeCompare(b.date));
  for (const task of tasks) {
    const item = document.createElement("li");
    item.textContent = `${task.name} (due ${task.date})`;
    list.append(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stops the page reloading
  tasks.push({ name: nameInput.value, date: dateInput.value, done: false });
  form.reset();
  render();
});