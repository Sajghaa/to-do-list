const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

let tasks = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = input.value.trim();
  if (taskText !== '') {
    const task = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(task);
    input.value = '';
    renderTasks();
  }
});
function renderTasks() {
  list.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button onclick="toggleTask(${task.id})" title="Mark as Done">
          <i class="fa-solid fa-check-circle"></i>
        </button>
        <button onclick="deleteTask(${task.id})" title="Delete Task">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
    list.appendChild(li);
  });
  saveTasks();
}

function deleteTask(id) {
  const li = Array.from(list.children).find(el =>
    el.querySelector('button[onclick*="deleteTask(' + id + ')"]')
  );

  if (li) {
    li.classList.add('fade-out');
    setTimeout(() => {
      tasks = tasks.filter(task => task.id !== id);
      renderTasks();
    }, 250); 
  }
}


function toggleTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  renderTasks();
}
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

window.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('tasks');
  if (saved) {
    tasks = JSON.parse(saved);
    renderTasks();
  }
});
