let redLight = document.querySelector('.round-red');
let yellowLight = document.querySelector('.round-yellow');
let greenLight = document.querySelector('.round-green');

let redBtn = document.querySelector('.red-btn');
let yellowBtn = document.querySelector('.yellow-btn');
let greenBtn = document.querySelector('.green-btn');
let blackBtn = document.querySelector('.black-btn');

let message = document.querySelector('.message')

function turnOffAll() {
    redLight.style.backgroundColor = 'gray';
    yellowLight.style.backgroundColor = 'gray';
    greenLight.style.backgroundColor = 'gray';
}

redBtn.addEventListener('click', () => {
    turnOffAll();
    redLight.style.backgroundColor = 'red';
    message.textContent = 'Стоять'

});

yellowBtn.addEventListener('click', () => {
    turnOffAll();
    yellowLight.style.backgroundColor = 'yellow';
    message.textContent = 'Приготовтесь'

});

greenBtn.addEventListener('click', () => {
    turnOffAll();
    greenLight.style.backgroundColor = 'green';
    message.textContent = 'Можно'

});

blackBtn.addEventListener('click', () => {
    turnOffAll();
    message.textContent = 'Такого цвета нет!!!'

});
