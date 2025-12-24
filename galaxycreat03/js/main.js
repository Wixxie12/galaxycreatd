// js/main.js
document.addEventListener('DOMContentLoaded', function () {
    initializePage();

    // Проверяем, существует ли экран загрузки на этой странице
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        // Всегда скрываем загрузку через 1 секунду максимум
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 800); // Уменьшил время для более быстрой загрузки
    }

    // Инициализация навигационных кнопок
    initializeNavButtons();
});

function initializePage() {
    // Общая инициализация страницы
    console.log('GalaxyCreat page initialized');
}

function initializeNavButtons() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            // Только для внутренних ссылок, не начинающихся с http
            const href = this.getAttribute('href');
            if (href && !href.startsWith('http') && href !== '#') {
                e.preventDefault();

                // Анимация нажатия
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);

                // Плавный переход
                document.body.style.opacity = '0.7';
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
}

// Глобальная функция для перехода между страницами
function navigateTo(url) {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) {
        // Создаем временный экран загрузки
        const tempLoader = document.createElement('div');
        tempLoader.className = 'loading-screen';
        tempLoader.id = 'tempLoadingScreen';
        tempLoader.innerHTML = `
            <div class="logo-loading">
                <div class="logo-glow"></div>
                <img src="images/logo.jpg" alt="GalaxyCreat" class="loading-logo">
            </div>
        `;
        document.body.appendChild(tempLoader);
    }

    document.body.style.opacity = '0.7';
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}