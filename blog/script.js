let titleInput = document.querySelector('.title');
let bodyInput = document.querySelector('.body');
let button = document.querySelector('.btn');
let blog = document.querySelector('.Blog');

function addArticle() {
    if (titleInput.value === '' || bodyInput.value === '') return;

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
    
    deleteBtn.addEventListener('click', () => article.remove());
    updateBtn.addEventListener('click', () => {
        updateArticle(article, updateBtn);
    });

    blog.appendChild(article);

    titleInput.value = '';
    bodyInput.value = '';
}

function updateArticle(article, btn) {
    const h2 = article.querySelector('.article-title');
    const p = article.querySelector('.article-body');

    if (btn.textContent === 'Update') {
        h2.contentEditable = "true";
        p.contentEditable = "true";
        h2.style.border = "1px dashed #4a90e2";
        p.style.border = "1px dashed #4a90e2";
        h2.focus();
        btn.textContent = 'Save';
        btn.style.backgroundColor = '#27ae60'; 
    } 
    else {
        h2.contentEditable = "false";
        p.contentEditable = "false";
        h2.style.border = "none";
        p.style.border = "none";
        btn.textContent = 'Update';
        btn.style.backgroundColor = '';
    }
}

button.addEventListener('click', addArticle);
