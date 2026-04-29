const buttons = document.querySelectorAll('button')

buttons.forEach(button => {
    button.addEventListener('click', () => {
    const answer = button.previousElementSibling

    if (answer.style.display === 'block') {
        answer.style.display = 'none'
        button.textContent = 'Показать ответ'
    } else {
        answer.style.display = 'block'
        button.textContent = 'Скрыть ответ'
    }
    })
})