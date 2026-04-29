function addBlogPost() {
    const titleInput = document.getElementById('title'); // Получаем элементы из HTML
    const contentInput = document.getElementById('content'); // Тестовая область текста
    const blogPostContainer = document.getElementById('blog-posts'); // Блок, где будут статьи

    const title = titleInput.value; // Получаем значения из полей
    const content = contentInput.value;

    if (title && content) { // Если title и content не пустые
        const article = document.createElement('article'); // Создаем статью
        article.innerHTML = ```
            <h2>${title}</h2>
            <p>${content}</p>
        ;
        ```
        
        // Добавляем статью внутрь контейнера
        blogPostContainer.appendChild(article);

        // Очищаем поля формы после публикации
        titleInput.value = "";
        contentInput.value = "";
    } else {
        alert('Заполните все поля!'); // Если поля пустые, показываем предупреждение
    }
}

const input = document.querySelector('#input'); // Поле ввода текста
const createButton = document.querySelector('#create_button'); // Кнопка создания
const todoList = document.querySelector('#todo_list'); // Контейнер списка

const createTodo = () => {
    // Проверка на пустую строку или пробелы
    if (input.value.trim() === '') {
        return alert('Нельзя вводить пустоту или пробелы');
    }

    const div = document.createElement('div');
    div.setAttribute('class', 'block_text'); // Устанавливаем класс для стилей

    const divButtons = document.createElement('div');
    divButtons.setAttribute('class', 'div_button');

    const text = document.createElement('h3');
    const deleteButton = document.createElement('button');
    deleteButton.setAttribute('class', 'delete_button');
    const editButton = document.createElement('button');
    editButton.setAttribute('class', 'edit_button');

    deleteButton.innerHTML = 'DELETE';
    editButton.innerHTML = 'EDIT';
    text.innerHTML = input.value;

    // Сборка структуры элементов
    divButtons.append(deleteButton, editButton);
    div.append(text, divButtons);
    
    // Добавление в начало списка
    todoList.prepend(div);
    input.value = '';

    // Добавляем возможность зачеркивания текста при клике
    text.addEventListener('click', () => text.classList.toggle('toggle'));
};

// Вызов функции при клике на кнопку
createButton.onclick = () => createTodo();

// Вызов функции при нажатии Enter
window.onkeydown = (event) => {
    if (event.code === 'Enter') {
        createTodo();
    }
};