let titleInput = document.querySelector('.title'); // Переименовал для ясности
let bodyInput = document.querySelector('.body');
let button = document.querySelector('.btn');
let blog = document.querySelector('.Blog');

function addArticle() {
    if (titleInput.value === '' || bodyInput.value === '') return; // Проверка на пустоту

    let article = document.createElement('div');
    article.classList.add('article');

    article.innerHTML = `
        <h2 class="article-title">${titleInput.value}</h2>
        <p class="article-body">${bodyInput.value}</p>
        <button class='delete-btn'>Delete</button>
        <button class='update-btn'>Update</button>
        <hr>
    `;

    const deleteBtn = article.querySelector('.delete-btn');
    const updateBtn = article.querySelector('.update-btn');
    
    // Удаление
    deleteBtn.addEventListener('click', () => article.remove());

    // Редактирование
    updateBtn.addEventListener('click', () => {
        updateArticle(article, updateBtn);
    });

    blog.appendChild(article);

    // Очистка полей
    titleInput.value = '';
    bodyInput.value = '';
}

function updateArticle(article, btn) {
    const h2 = article.querySelector('.article-title');
    const p = article.querySelector('.article-body');

    // Если сейчас режим "Update"
    if (btn.textContent === 'Update') {
        h2.contentEditable = "true"; // Разрешаем править текст
        p.contentEditable = "true";
        h2.style.border = "1px dashed #4a90e2"; // Подсветим, что можно менять
        p.style.border = "1px dashed #4a90e2";
        h2.focus(); // Ставим курсор
        btn.textContent = 'Save';
        btn.style.backgroundColor = '#27ae60'; // Меняем цвет на зеленый
    } 
    // Если нажали "Save"
    else {
        h2.contentEditable = "false";
        p.contentEditable = "false";
        h2.style.border = "none";
        p.style.border = "none";
        btn.textContent = 'Update';
        btn.style.backgroundColor = ''; // Возвращаем исходный цвет
    }
}

button.addEventListener('click', addArticle);
