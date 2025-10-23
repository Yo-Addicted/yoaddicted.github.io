const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

let tasks = [];

function renderTasks(filter = 'All') {
    taskList.innerHTML = '';

    const today = new Date().toISOString().split('T')[0];
    let filtered = tasks;

    if (filter === 'today') {
        filtered = tasks.filter(task => task.date === today);
    } else if (filter === 'Upcoming') {
        filtered = tasks.filter(task => task.date > today);
    } else if (filter === 'completed') {
        filtered = tasks.filter(task => task.completed);
    }

    filtered.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <input type="checkbox" data-index="${index}" ${task.completed ? 'checked' : ''}>
            <span style="text-decoration: ${task.completed ? 'line-through' : 'none'}">
                ${task.text}
            </span>
            <small>${task.date}</small>
        `;
        taskList.appendChild(li);
    });
}

addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    const date = new Date().toISOString().split('T')[0];

    if (text) {
        tasks.push({ text, date, completed: false });
        taskInput.value = '';
        renderTasks();
    }
});

taskList.addEventListener('change', e => {
    if (e.target.matches('input[type="checkbox"]')) {
        const index = e.target.dataset.index;
        tasks[index].completed = e.target.checked;
        renderTasks();
    }
});

document.getElementById('All')?.addEventListener('click', () => renderTasks('All'));
document.getElementById('today')?.addEventListener('click', () => renderTasks('today'));
document.getElementById('Upcoming')?.addEventListener('click', () => renderTasks('Upcoming'));
document.getElementById('completed')?.addEventListener('click', () => renderTasks('completed'));

renderTasks();
