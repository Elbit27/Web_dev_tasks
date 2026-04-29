const options = document.querySelectorAll('.option');
const dropZone = document.getElementById('drop-zone');
let selectedOption = null;

// Логика Drag and Drop
options.forEach(opt => {
    opt.addEventListener('dragstart', (e) => {
        selectedOption = e.target;
        e.target.style.opacity = '0.5';
    });

    opt.addEventListener('dragend', (e) => {
        e.target.style.opacity = '1';
    });
});

dropZone.addEventListener('dragover', (e) => e.preventDefault());

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    if (selectedOption) {
        dropZone.textContent = selectedOption.textContent;
        dropZone.classList.add('filled');
        // Сохраняем правильность в атрибут зоны
        dropZone.dataset.correct = selectedOption.dataset.correct;
    }
});

function checkResult() {
    if (!dropZone.classList.contains('filled')) {
        alert("Сначала перетащи вариант!");
        return;
    }

    if (dropZone.dataset.correct === "true") {
        alert("✅ Правильно! Контекст сохранен.");
        dropZone.style.backgroundColor = "#50fa7b";
    } else {
        alert("❌ Ошибка! Контекст будет потерян (undefined).");
        dropZone.style.backgroundColor = "#ff5555";
    }
}

function resetAll() {
    dropZone.textContent = "сбрось сюда";
    dropZone.classList.remove('filled');
    dropZone.style.backgroundColor = "";
    delete dropZone.dataset.correct;
}
