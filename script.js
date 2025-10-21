const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const clearAllBtn = document.getElementById('clearAllBtn');

let tasks = [];

function updateTaskCount() {
  const remaining = tasks.filter(task => !task.completed).length;
  taskCount.textContent = `Tasks Left: ${remaining}`;
}

// Function to create a task row and append to list
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-row';
    if (task.completed) li.classList.add('completed');

    const taskSpan = document.createElement('span');
    taskSpan.textContent = task.text;

    const btnGroup = document.createElement('div');

    // ✅ Mark complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✅';
    completeBtn.className = 'complete-btn';
    completeBtn.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
      updateTaskCount();
    };

    // ✅ Edit button logic
    const editBtn = document.createElement('button');
    editBtn.textContent = '✏️';
    editBtn.className = 'edit-btn';
    editBtn.onclick = () => {
      const newText = prompt('Edit your task:', tasks[index].text);
      if (newText !== null && newText.trim() !== '') {
        tasks[index].text = newText.trim();
        renderTasks();
      }
    };

    // ✅ Delete button logic
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑️';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      renderTasks();
      updateTaskCount();
    };

    btnGroup.appendChild(completeBtn);
    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);

    li.appendChild(taskSpan);
    li.appendChild(btnGroup);
    taskList.appendChild(li);
  });
}
addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;
  tasks.push({ text: taskText, completed: false });
  taskInput.value = '';
  renderTasks();
  updateTaskCount();
});
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});
clearAllBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all tasks?')) {
    tasks = [];
    renderTasks();
    updateTaskCount();
  }
});
renderTasks();