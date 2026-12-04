document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('taskForm');
    const taskList = document.getElementById('taskList');
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }

    function renderTasks(filter = 'all') {
        taskList.innerHTML = '';
        let filteredTasks = tasks;
        if (filter === 'completed') filteredTasks = tasks.filter(t => t.completed);
        if (filter === 'pending') filteredTasks = tasks.filter(t => !t.completed);

        filteredTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = `priority-${task.priority} ${task.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <div class="task-info">
                    <span class="task-text">${task.text}</span>
                    <span class="meta">Due: ${task.dueDate || 'No date'} | Priority: ${task.priority}</span>
                </div>
                <div class="actions">
                    <button class="complete-btn" onclick="toggleTask(${index})">✓</button>
                    <button class="delete-btn" onclick="deleteTask(${index})">✕</button>
                </div>
            `;
            taskList.appendChild(li);
        });
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = document.getElementById('taskInput').value;
        const dueDate = document.getElementById('dueDate').value;
        const priority = document.getElementById('priority').value;

        tasks.push({ text, dueDate, priority, completed: false });
        taskForm.reset();
        saveTasks();
    });

    window.toggleTask = (index) => {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
    };

    window.deleteTask = (index) => {
        tasks.splice(index, 1);
        saveTasks();
    };

    window.filterTasks = (filter) => renderTasks(filter);
    renderTasks();
});
