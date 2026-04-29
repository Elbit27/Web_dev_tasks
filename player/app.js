const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const mainImage = document.querySelector('.cover-image');
const title = document.querySelector('.text-overlay h1');
const description = document.querySelector('.text-overlay p');
const thumbs = document.querySelectorAll('.thumb');
const progressFill = document.querySelector('.progress-fill');
const speedSlider = document.querySelector('.speed-slider');
const speedValue = document.querySelector('.speed-value');
const autoPlayCheck = document.querySelector('.autoplay-trigger');
const loopCheck = document.querySelector('.loop-trigger');
const dotsContainer = document.querySelector('.dots-container');

// 1. МАССИВ ДОЛЖЕН БЫТЬ ПЕРВЫМ
const slides = [
    { src: 'images/raye.jpeg', title: 'Лесные тропы', desc: 'Прогулка по осеннему лесу' },
    { src: 'images/_.jpeg', title: 'Городской закат', desc: 'Романтика большого города' },
    { src: 'images/__.jpeg', title: 'Горный воздух', desc: 'Вершины мира' },
    { src: 'images/dog.jpeg', title: 'Друг человека', desc: 'Верный спутник' },
    { src: 'images/cat.jpeg', title: 'Домашний уют', desc: 'Мягкий комочек' }
];

let currentIndex = 0;

// 2. Создаем кружочки ПОСЛЕ объявления массива
slides.forEach(() => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateUI() {
    // Прогресс в процентах
    const totalSlides = slides.length;
    const progressPercent = ((currentIndex + 1) / totalSlides) * 100;
    progressFill.style.width = progressPercent + '%';

    // Обновление кружочков
    dots.forEach((dot, index) => {
        if (index <= currentIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    // Обновление контента
    mainImage.src = slides[currentIndex].src;
    title.textContent = slides[currentIndex].title;
    description.textContent = slides[currentIndex].desc;

    // Обновление миниатюр
    thumbs.forEach(t => t.classList.remove('active'));
    if(thumbs[currentIndex]) thumbs[currentIndex].classList.add('active');
}

function changeTrack(index) {
    if (index >= slides.length) {
        if (loopCheck.checked) currentIndex = 0;
        else return;
    } else if (index < 0) {
        currentIndex = slides.length - 1;
    } else {
        currentIndex = index;
    }
    updateUI();
}

// Автовоспроизведение с учетом скорости ползунка
let timer;
function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        if (autoPlayCheck.checked) {
            changeTrack(currentIndex + 1);
        }
    }, 4000 / parseFloat(speedSlider.value)); // Скорость влияет на задержку
}

nextBtn.addEventListener('click', () => {
    changeTrack(currentIndex + 1);
    startTimer(); // Сбрасываем таймер при ручном клике
});

prevBtn.addEventListener('click', () => {
    changeTrack(currentIndex - 1);
    startTimer();
});

thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
        changeTrack(index);
        startTimer();
    });
});

speedSlider.addEventListener('input', (e) => {
    speedValue.textContent = e.target.value + 'x';
    startTimer(); // Перезапуск таймера с новой скоростью
});

// Запуск
updateUI();
startTimer();
