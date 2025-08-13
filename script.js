document.addEventListener("DOMContentLoaded", function () {
  const taskInput = document.querySelector('input[type="text"]');
  const timeInput = document.querySelector('input[type="time"]');
  const dateInput = document.querySelector('input[type="date"]');
  const addButton = document.querySelector('.button button');

  const taskList = document.createElement('ul');
  taskList.className = 'task-list';
  document.querySelector('.cont').appendChild(taskList);

  addButton.addEventListener('click', function () {
    const taskText = taskInput.value.trim();
    const taskTime = timeInput.value;
    const taskDate = dateInput.value;

    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    const taskItem = document.createElement('li');
    taskItem.className = 'task-item';

    taskItem.innerHTML = `
      <span><strong>${taskText}</strong><br> ${taskTime} | 
       ${taskDate}</span>
      <button class="delete-btn"></button>
    `;

    taskList.appendChild(taskItem);

    // Clear inputs
    taskInput.value = "";
    timeInput.value = "";
    dateInput.value = "";

    // Delete task
    taskItem.querySelector('.delete-btn').addEventListener('click', function () {
      taskItem.remove();
    });
  });
});
