document.addEventListener('DOMContentLoaded', () => {
    const addTaskButton = document.getElementById('addTaskButton');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    
    addTaskButton.addEventListener('click', () => {
      const taskText = taskInput.value.trim();
      if (taskText) {
        const li = document.createElement('li');
        li.textContent = taskText;
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => li.remove();
        li.appendChild(deleteButton);
        taskList.appendChild(li);
        taskInput.value = '';
      }
    });
  
    taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') addTaskButton.click();
    });
  });

  

  