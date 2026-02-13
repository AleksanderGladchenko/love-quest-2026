// --- КОНФІГУРАЦІЯ ---
const levels = [
    { code: "R7ABATY", img: "1.jpg" },
    { code: "AB7TYB", img: "2.jpg" },
    { code: "KYCBRY", img: "3.jpg" },
    { code: "MARFY", img: "4.jpg" },
    { code: "GFRIRE", img: "5.jpg" },
    { code: "KFRAT", img: "6.jpg" },
    { code: "ABFKCF", img: "7.jpg" },
    { code: "CFAR", img: "8.jpg" },
    { code: "YTRFAKTCH", img: "9.jpg" }
];

// --- ЗМІННІ ---
let currentLevel = 0;
const DOM = {
    gameArea: document.getElementById('game-area'),
    finalArea: document.getElementById('final-area'),
    img: document.getElementById('hint-image'),
    input: document.getElementById('code-input'),
    btn: document.getElementById('submit-btn'),
    error: document.getElementById('error-msg'),
    levelNum: document.getElementById('level-indicator'),
    progress: document.getElementById('progress-fill'),
    heart: document.getElementById('heart'),
    tapHint: document.querySelector('.tap-hint'),
    reward: document.getElementById('reward-content'),
    easterEgg: document.getElementById('easter-egg-btn'),
    modal: document.getElementById('modal-khinkali'),
    modalClose: document.querySelector('.close-btn'),
    modalOk: document.querySelector('.ok-btn'),
    scaryBtn: document.querySelector('.scary-trigger')
};

// --- ІНІЦІАЛІЗАЦІЯ ---
function init() {
    updateLevelUI();
}

function updateLevelUI() {
    // Оновлення прогрес-бару
    const progressPercent = ((currentLevel + 1) / levels.length) * 100;
    DOM.progress.style.width = `${progressPercent}%`;

    // Оновлення тексту
    DOM.levelNum.textContent = currentLevel + 1;

    // Плавна зміна картинки
    DOM.img.style.opacity = 0;
    setTimeout(() => {
        DOM.img.src = `img/${levels[currentLevel].img}`;
    }, 500);
}

// --- ЛОГІКА ---
DOM.btn.addEventListener('click', checkCode);

function checkCode() {
    const userCode = DOM.input.value.trim().toUpperCase();
    const correctCode = levels[currentLevel].code;

    if (userCode === correctCode) {
        successEffect();
    } else {
        errorEffect();
    }
}

function successEffect() {
    // 1. Салют
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });

    // 2. Очистка
    DOM.error.classList.remove('error-visible');
    DOM.input.value = '';

    // 3. Перехід
    currentLevel++;

    if (currentLevel < levels.length) {
        updateLevelUI();
    } else {
        showFinalScreen();
    }
}

function errorEffect() {
    DOM.error.classList.add('error-visible');
    DOM.input.classList.add('shake');
    // Вібрація (працює тільки на Android, на iOS блокується без дії користувача, але хай буде)
    if (navigator.vibrate) navigator.vibrate(200);
    setTimeout(() => DOM.input.classList.remove('shake'), 500);
}

function showFinalScreen() {
    DOM.gameArea.classList.add('hidden');
    DOM.finalArea.classList.remove('hidden');
    // Тут прибрали появу пасхалки. Тепер вона з'явиться тільки після кліку на серце.
}

// --- ФІНАЛ (СЕРЦЕ) ---
let heartClicked = false;
DOM.heart.addEventListener('click', () => {
    if (heartClicked) return;
    heartClicked = true;

    // Мега салют
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // Анімація серця
    DOM.heart.style.animation = "none";
    DOM.heart.style.transform = "scale(1.5)";
    DOM.tapHint.classList.add('hidden');

    // Показуємо нагороду
    DOM.reward.classList.remove('hidden');

    // --- ПРАВКА ТУТ: Пасхалка з'являється через 2.5 сек після кліку ---
    setTimeout(() => {
        DOM.easterEgg.classList.remove('hidden');
        // Додамо плавну появу через CSS клас (опціонально, але красиво)
        DOM.easterEgg.style.opacity = 0;
        DOM.easterEgg.style.transition = "opacity 1s";
        requestAnimationFrame(() => DOM.easterEgg.style.opacity = 1);
    }, 2500);
});

// --- МОДАЛКА (ХІНКАЛІ) ---
DOM.scaryBtn.addEventListener('click', () => {
    DOM.modal.style.display = "flex";
});

const closeModal = () => DOM.modal.style.display = "none";
DOM.modalClose.addEventListener('click', closeModal);
DOM.modalOk.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    if (e.target === DOM.modal) closeModal();
});

init();