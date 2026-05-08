let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';
let editId = null; // Для хранения ID редактируемой задачи


document.getElementById('search-input').addEventListener('input', renderTasks);
document.getElementById('filter-priority').addEventListener('change', renderTasks);
document.getElementById('filter-status').addEventListener('change', renderTasks);


const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="bi bi-sun"></i> Светлая тема';
}

window.onload = function() {
    setDefaultDate();
    renderTasks();
};

themeToggle.addEventListener('click', () => {
    let theme = document.body.getAttribute('data-theme');
    if (theme === 'dark') {
        document.body.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="bi bi-moon-stars"></i> Темная тема';
        localStorage.setItem('theme', 'light');
    } else {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="bi bi-sun"></i> Светлая тема';
        localStorage.setItem('theme', 'dark');
    }
});

function setDefaultDate() {
    const dateInput = document.getElementById('task-date');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
}

function addTask() {
    const title = document.getElementById('task-title').value;
    const desc = document.getElementById('task-desc').value;
    const date = document.getElementById('task-date').value;
    const priority = document.getElementById('task-priority').value;
    const category = document.getElementById('task-category').value;

    if (!title) return alert("Введите название задачи!");

    if (editId !== null) {
        // Если мы в режиме редактирования — обновляем существующую
        tasks = tasks.map(t => t.id === editId ? { ...t, title, desc, date, priority, category } : t);
        editId = null;
        document.querySelector('.btn-add').innerText = 'Добавить задачу';
    } else {
        // Иначе создаем новую
        const task = {
            id: Date.now(),
            title, desc, date: date || 'Нет даты',
            priority, category, completed: false
        };
        tasks.push(task);
    }

    saveAndRender();
    clearForm();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    document.getElementById('task-title').value = task.title;
    document.getElementById('task-desc').value = task.desc;
    document.getElementById('task-date').value = task.date;
    document.getElementById('task-priority').value = task.priority;
    document.getElementById('task-category').value = task.category;

    editId = id;
    document.querySelector('.btn-add').innerText = 'Сохранить изменения';
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Скролл к форме
}

function clearForm() {
    document.getElementById('task-title').value = '';
    document.getElementById('task-desc').value = '';
    setDefaultDate();
    editId = null;
    document.querySelector('.btn-add').innerText = 'Добавить задачу';
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    saveAndRender(); 

}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}

function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function updateStats() {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    const total = tasks.length;
    const done = tasks.filter(t => t.completed).length;
    const active = total - done;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    const overdue = tasks.filter(t => {
        if (t.completed || !t.date || t.date === 'Нет даты') return false;
        const taskDate = new Date(t.date);
        return taskDate < now;
    }).length;

    document.getElementById('total-count').innerText = total;
    document.getElementById('done-count').innerText = done;
    document.getElementById('active-count').innerText = active;
    document.getElementById('overdue-count').innerText = overdue;
    document.getElementById('percent-text').innerText = percent + '%';
    document.getElementById('progress-fill').style.width = percent + '%';


    document.querySelectorAll('#filter-list li').forEach(li => {
        const cat = li.getAttribute('data-cat');
        const countSpan = li.querySelector('.cat-count');
        
        if (cat === 'all') {
            countSpan.innerText = tasks.length;
        } else {
            const count = tasks.filter(t => t.category === cat).length;
            countSpan.innerText = count;
        }
    });

}

function renderTasks() {
    const wrapper = document.getElementById('tasks-wrapper');
    const sortType = document.getElementById('task-sort').value;
    wrapper.innerHTML = '';

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    let filtered = tasks.filter(task => {
        if (currentFilter === 'all') return true;
        return task.category === currentFilter;
    });

    filtered.sort((a, b) => {
        if (sortType === 'newest') return b.id - a.id;
        if (sortType === 'oldest') return a.id - b.id;
        if (sortType === 'priority') {
            const weights = { "Высокий": 3, "Средний": 2, "Низкий": 1 };
            return weights[b.priority] - weights[a.priority];
        }
        return 0;
    });

    filtered.sort((a, b) => a.completed - b.completed);

    filtered.forEach(task => {
        const taskDate = new Date(task.date);
        const isOverdue = !task.completed && task.date !== 'Нет даты' && taskDate < now;

        const div = document.createElement('div');
        div.className = `task-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`;
        div.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
            <div class="task-text" onclick="openTaskDetails(${task.id})">
                <strong>${task.title}</strong>
                <span>${task.priority} • ${task.category} • До: ${task.date}</span>
            </div>
            <div class="task-actions">
                <button class="update-btn" onclick="editTask(${task.id})"><i class="bi bi-pencil-square"></i></button>
                <button class="delete-btn" onclick="deleteTask(${task.id})"><i class="bi bi-trash"></i></button>
            </div>
        `;
        wrapper.appendChild(div);
    });

    updateStats();
}


function openTaskDetails(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    document.getElementById('modal-title').innerText = task.title;
    document.getElementById('modal-desc').innerText = task.desc || "Описание отсутствует";
    document.getElementById('modal-date').innerText = task.date;
    document.getElementById('modal-cat').innerText = task.category;
    document.getElementById('modal-priority').innerText = task.priority;
    document.getElementById('modal-status').innerText = task.completed ? "Завершено ✅" : "В работе ⏳";

    document.getElementById('task-modal').style.display = "block";
}

function closeModal() {
    document.getElementById('task-modal').style.display = "none";
}

// Закрытие при клике вне окна
window.onclick = function(event) {
    const modal = document.getElementById('task-modal');
    if (event.target == modal) {
        closeModal();
    }
}



//-----------------------------Фильтрация---------------------------//

document.getElementById('filter-list').addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        // Убираем класс active у всех и добавляем нажатому
        document.querySelectorAll('#filter-list li').forEach(li => li.classList.remove('active'));
        e.target.classList.add('active');

        currentFilter = e.target.getAttribute('data-cat');
        renderTasks();
    }
});