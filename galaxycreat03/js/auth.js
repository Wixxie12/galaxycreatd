// js/auth.js
document.addEventListener('DOMContentLoaded', function () {
    initializeAuthForms();
    initializeTestAccount();
});

function initializeTestAccount() {
    // Инициализируем тестового пользователя admin/admin
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    // Проверяем, есть ли уже пользователь admin
    const adminExists = users.some(user => user.username === 'admin');

    if (!adminExists) {
        users.push({
            username: 'admin',
            email: 'admin@galaxycreat.com',
            password: 'admin', // В реальном приложении должен быть хэш
            registered: new Date().toISOString()
        });
        localStorage.setItem('users', JSON.stringify(users));
    }
}

function initializeAuthForms() {
    // Инициализация формы входа
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const username = document.getElementById('loginUsername').value.trim();
            const password = document.getElementById('loginPassword').value;

            if (validateLogin(username, password)) {
                // Показываем экран загрузки
                showLoadingScreen();

                // Сохраняем данные сессии
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);

                // Ищем email пользователя
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                const user = users.find(u => u.username === username);
                if (user && user.email) {
                    localStorage.setItem('email', user.email);
                }

                // Переход на страницу создания вселенной
                setTimeout(() => {
                    window.location.href = 'universe-name.html';
                }, 1000);
            }
        });
    }

    // Инициализация формы регистрации
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = document.getElementById('registerEmail').value.trim();
            const username = document.getElementById('registerUsername').value.trim();
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerPasswordConfirm').value;

            if (validateRegistration(email, username, password, confirmPassword)) {
                // Показываем экран загрузки
                showLoadingScreen();

                // Сохраняем пользователя
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                users.push({
                    username: username,
                    email: email,
                    password: password, // В реальном приложении должен быть хэш
                    registered: new Date().toISOString()
                });
                localStorage.setItem('users', JSON.stringify(users));

                // Сохраняем данные сессии
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                localStorage.setItem('email', email);
                localStorage.setItem('password', password);

                // Сообщение о подтверждении email
                setTimeout(() => {
                    alert('Регистрация успешна! На почту ' + email + ' отправлено письмо для подтверждения.');

                    // Переход на страницу создания вселенной
                    window.location.href = 'universe-name.html';
                }, 1500);
            }
        });
    }
}

function validateLogin(username, password) {
    // Сбрасываем ошибки
    resetErrors();

    // Простая валидация
    if (!username) {
        showError('loginUsernameError', 'Введите имя пользователя');
        return false;
    }

    if (!password) {
        showError('loginPasswordError', 'Введите пароль');
        return false;
    }

    // Проверяем существующих пользователей
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        showError('loginPasswordError', 'Неверное имя пользователя или пароль');
        return false;
    }

    return true;
}

function validateRegistration(email, username, password, confirmPassword) {
    let isValid = true;

    // Сбрасываем ошибки
    resetErrors();

    // Проверка email
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showError('registerEmailError', 'Введите корректный email');
        isValid = false;
    }

    // Проверка имени пользователя
    if (username.length < 3) {
        showError('registerUsernameError', 'Имя должно быть не менее 3 символов');
        isValid = false;
    }

    // Проверка на уникальность имени
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(user => user.username === username)) {
        showError('registerUsernameError', 'Это имя пользователя уже занято');
        isValid = false;
    }

    // Проверка пароля
    if (password.length < 7) {
        showError('registerPasswordError', 'Пароль должен быть не менее 7 символов');
        isValid = false;
    }

    // Проверка подтверждения пароля
    if (password !== confirmPassword) {
        showError('registerPasswordConfirmError', 'Пароли не совпадают');
        isValid = false;
    }

    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function resetErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
}

function showLoadingScreen() {
    // Создаем или показываем экран загрузки
    let loadingScreen = document.getElementById('loadingScreen');

    if (!loadingScreen) {
        loadingScreen = document.createElement('div');
        loadingScreen.id = 'loadingScreen';
        loadingScreen.className = 'loading-screen active';
        loadingScreen.innerHTML = `
            <div class="logo-loading">
                <div class="logo-glow"></div>
                <img src="images/logo.jpg" alt="GalaxyCreat" class="loading-logo">
            </div>
        `;
        document.body.appendChild(loadingScreen);
    } else {
        loadingScreen.classList.add('active');
        loadingScreen.style.display = 'flex';
        loadingScreen.style.opacity = '1';
    }
}