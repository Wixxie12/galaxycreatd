// js/situation-module.js
class SituationModule {
    constructor() {
        this.stats = {
            economy: 50,
            corruption: 20,
            satisfaction: 70,
            power: 50,
            aggression: 30,
            rebellionRisk: 0,
            magicLevel: 50,
            technology: 30,
            environment: 80
        };

        this.events = [];
        this.choices = [];
        this.updateInterval = null;
        this.eventInterval = null;
        this.choiceInterval = null;

        this.eventTemplates = [
            {
                condition: (stats) => stats.satisfaction < 30,
                text: "Нарастает недовольство среди населения. Люди требуют изменений.",
                type: "warning"
            },
            {
                condition: (stats) => stats.corruption > 60,
                text: "Коррупция достигла критического уровня. Чиновники обогащаются за счет народа.",
                type: "danger"
            },
            {
                condition: (stats) => stats.economy > 80,
                text: "Экономика процветает! Уровень жизни населения повышается.",
                type: "success"
            },
            {
                condition: (stats) => stats.economy < 30,
                text: "Экономический кризис. Безработица растет, цены повышаются.",
                type: "danger"
            },
            {
                condition: (stats) => stats.rebellionRisk > 50,
                text: "Риск восстания высок. В регионах начинаются волнения.",
                type: "danger"
            },
            {
                condition: (stats) => stats.magicLevel > 70,
                text: "Магическая энергия в мире достигла пика. Происходят необычные явления.",
                type: "info"
            },
            {
                condition: (stats) => stats.technology > 60 && stats.magicLevel < 30,
                text: "Технологический прогресс ускоряется. Появляются новые изобретения.",
                type: "success"
            },
            {
                condition: (stats) => stats.environment < 40,
                text: "Экологическая ситуация ухудшается. Природные ресурсы истощаются.",
                type: "warning"
            }
        ];

        this.choiceTemplates = [
            {
                trigger: (stats) => stats.satisfaction < 25,
                text: "Народ требует снижения налогов и повышения зарплат. Что делать?",
                options: [
                    { text: "Уступить требованиям", effect: { satisfaction: +15, economy: -10 } },
                    { text: "Подавить протесты силой", effect: { satisfaction: -10, power: +5, rebellionRisk: +20 } },
                    { text: "Начать переговоры", effect: { satisfaction: +5, corruption: +5 } }
                ]
            },
            {
                trigger: (stats) => stats.corruption > 55,
                text: "Обнаружена крупная коррупционная схема среди чиновников. Ваши действия?",
                options: [
                    { text: "Наказать виновных", effect: { corruption: -20, satisfaction: +10 } },
                    { text: "Закрыть глаза за долю", effect: { corruption: +10, economy: +5 } },
                    { text: "Реорганизовать систему", effect: { corruption: -10, satisfaction: +5, power: -5 } }
                ]
            },
            {
                trigger: (stats) => stats.magicLevel > 65 && stats.technology < 40,
                text: "Маги обнаружили способ усилить магию, но это замедлит технологический прогресс.",
                options: [
                    { text: "Инвестировать в магию", effect: { magicLevel: +15, technology: -10 } },
                    { text: "Развивать технологии", effect: { technology: +15, magicLevel: -10 } },
                    { text: "Искать баланс", effect: { magicLevel: +5, technology: +5 } }
                ]
            },
            {
                trigger: (stats) => stats.environment < 50,
                text: "Экологи бьют тревогу: природа страдает от промышленности.",
                options: [
                    { text: "Ввести эко-стандарты", effect: { environment: +15, economy: -10 } },
                    { text: "Игнорировать проблемы", effect: { environment: -10, economy: +5 } },
                    { text: "Найти компромисс", effect: { environment: +5, economy: -2 } }
                ]
            }
        ];
    }

    start() {
        this.loadWorldData();

        // Обновляем статистику каждые 4 секунды
        this.updateInterval = setInterval(() => this.updateStats(), 4000);

        // Генерируем события каждые 5 секунд
        this.eventInterval = setInterval(() => this.generateEvent(), 5000);

        // Предлагаем выбор каждые 40 секунд
        this.choiceInterval = setInterval(() => this.generateChoice(), 40000);

        console.log('Situation Module started');
    }

    stop() {
        if (this.updateInterval) clearInterval(this.updateInterval);
        if (this.eventInterval) clearInterval(this.eventInterval);
        if (this.choiceInterval) clearInterval(this.choiceInterval);
        console.log('Situation Module stopped');
    }

    loadWorldData() {
        // Загружаем данные мира из localStorage
        try {
            const populationData = JSON.parse(localStorage.getItem('populationData') || '{}');
            const faunaData = JSON.parse(localStorage.getItem('faunaData') || '{}');
            const laws = JSON.parse(localStorage.getItem('selectedLaws') || '[]');
            const government = JSON.parse(localStorage.getItem('governmentData') || '{}');

            // Применяем эффекты от законов
            this.applyLawEffects(laws);

            // Применяем эффекты от правительства
            this.applyGovernmentEffects(government);

        } catch (error) {
            console.error('Error loading world data:', error);
        }
    }

    applyLawEffects(laws) {
        laws.forEach(law => {
            switch (law) {
                case 'magic_unlimited':
                    this.stats.magicLevel += 20;
                    this.stats.technology += 5;
                    break;
                case 'magic_ban':
                    this.stats.magicLevel -= 30;
                    this.stats.technology += 10;
                    this.stats.satisfaction -= 10;
                    break;
                case 'dictatorship':
                    this.stats.power += 30;
                    this.stats.satisfaction -= 20;
                    this.stats.corruption += 20;
                    break;
                case 'equality':
                    this.stats.satisfaction += 25;
                    this.stats.corruption -= 10;
                    this.stats.power -= 10;
                    break;
                case 'isolationism':
                    this.stats.aggression += 15;
                    this.stats.economy -= 10;
                    break;
                case 'common_council':
                    this.stats.satisfaction += 10;
                    this.stats.corruption -= 5;
                    break;
                case 'separate_markets':
                    this.stats.economy -= 15;
                    this.stats.corruption += 10;
                    break;
                case 'city_head':
                    this.stats.power -= 20;
                    this.stats.satisfaction += 10;
                    break;
            }
        });
    }

    applyGovernmentEffects(government) {
        if (!government.type) return;

        switch (government.type) {
            case 'monarchy':
                this.stats.power += 20;
                this.stats.corruption += 10;
                break;
            case 'council':
                this.stats.satisfaction += 10;
                this.stats.power -= 5;
                break;
            case 'republic':
                this.stats.satisfaction += 15;
                this.stats.economy += 10;
                break;
            case 'anarchy':
                this.stats.power -= 30;
                this.stats.aggression += 20;
                break;
        }

        // Применяем эффекты лидеров
        Object.entries(government.leaders || {}).forEach(([region, leader]) => {
            if (!leader) return;

            switch (leader) {
                case 'just':
                case 'patron':
                case 'elder':
                case 'hero':
                case 'wizard':
                    this.stats.satisfaction += 5;
                    this.stats.corruption -= 3;
                    break;
                case 'corrupt':
                case 'greedy':
                case 'landlord':
                    this.stats.corruption += 10;
                    this.stats.satisfaction -= 8;
                    this.stats.economy += 5;
                    break;
                case 'reformer':
                case 'genius':
                    this.stats.technology += 8;
                    this.stats.satisfaction += 3;
                    break;
                case 'conqueror':
                    this.stats.aggression += 15;
                    this.stats.power += 10;
                    break;
                case 'commander':
                    this.stats.power += 8;
                    this.stats.satisfaction += 3;
                    break;
                case 'dealer':
                    this.stats.economy += 10;
                    this.stats.corruption += 8;
                    break;
                case 'scientist':
                    this.stats.technology += 12;
                    this.stats.magicLevel += 5;
                    this.stats.satisfaction -= 5;
                    break;
                case 'official':
                    this.stats.corruption += 5;
                    this.stats.satisfaction -= 5;
                    break;
            }
        });
    }

    updateStats() {
        // Базовая логика изменений
        if (this.stats.economy > 60) this.stats.satisfaction += 1;
        if (this.stats.economy < 40) this.stats.satisfaction -= 1;

        if (this.stats.corruption > 50) this.stats.satisfaction -= 2;
        if (this.stats.corruption < 20) this.stats.satisfaction += 1;

        if (this.stats.power > 70) this.stats.aggression -= 1;
        if (this.stats.power < 30) this.stats.aggression += 1;

        // Экономика зависит от удовлетворенности и коррупции
        if (this.stats.satisfaction > 60) this.stats.economy += 1;
        if (this.stats.satisfaction < 40) this.stats.economy -= 1;

        if (this.stats.corruption > 40) this.stats.economy -= 0.5;

        // Риск восстания
        this.stats.rebellionRisk = Math.max(0,
            (100 - this.stats.satisfaction) * 0.7 +
            this.stats.aggression * 0.3 -
            this.stats.power * 0.5
        );

        // Ограничиваем значения от 0 до 100
        Object.keys(this.stats).forEach(key => {
            this.stats[key] = Math.max(0, Math.min(100, this.stats[key]));
        });

        // Сохраняем статистику
        this.saveStats();

        // Обновляем интерфейс
        this.updateUI();
    }

    generateEvent() {
        // Проверяем условия для каждого шаблона события
        this.eventTemplates.forEach(template => {
            if (template.condition(this.stats)) {
                // Шанс генерации события - 30%
                if (Math.random() < 0.3) {
                    const event = {
                        time: new Date().toLocaleTimeString(),
                        text: template.text,
                        type: template.type
                    };

                    this.events.unshift(event);

                    // Ограничиваем количество событий
                    if (this.events.length > 20) {
                        this.events.pop();
                    }

                    // Сохраняем события
                    this.saveEvents();

                    // Обновляем интерфейс событий
                    this.updateEventsUI();

                    // Показываем уведомление
                    this.showNotification();
                }
            }
        });
    }

    generateChoice() {
        // Ищем подходящий шаблон выбора
        const availableChoices = this.choiceTemplates.filter(template =>
            template.trigger(this.stats)
        );

        if (availableChoices.length > 0 && Math.random() < 0.7) {
            const template = availableChoices[Math.floor(Math.random() * availableChoices.length)];
            const choice = {
                id: 'choice_' + Date.now(),
                text: template.text,
                options: template.options,
                expires: Date.now() + 10000 // 10 секунд на выбор
            };

            this.choices.push(choice);
            this.showChoice(choice);
        }
    }

    showChoice(choice) {
        // Показываем модальное окно с выбором
        const modal = document.getElementById('choiceModal');
        const text = document.getElementById('choiceText');
        const options = document.getElementById('choiceOptions');
        const timerBar = document.getElementById('choiceTimerBar');
        const timerCount = document.getElementById('timerCount');

        if (!modal || !text || !options) return;

        text.textContent = choice.text;
        options.innerHTML = '';

        // Добавляем варианты ответа
        choice.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'choice-option';
            optionElement.textContent = option.text;
            optionElement.addEventListener('click', () => {
                this.handleChoice(choice.id, index);
                this.hideChoice();
            });
            options.appendChild(optionElement);
        });

        // Запускаем таймер
        const startTime = Date.now();
        const duration = 10000; // 10 секунд

        const updateTimer = () => {
            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, duration - elapsed);
            const percentage = (remaining / duration) * 100;

            timerBar.style.width = percentage + '%';
            timerCount.textContent = Math.ceil(remaining / 1000);

            if (remaining > 0) {
                requestAnimationFrame(updateTimer);
            } else {
                // Время вышло, выбираем случайный вариант
                this.handleChoice(choice.id, Math.floor(Math.random() * choice.options.length));
                this.hideChoice();
            }
        };

        // Показываем модальное окно
        document.getElementById('modalOverlay').classList.add('active');
        modal.classList.add('active');

        // Запускаем таймер
        updateTimer();
    }

    hideChoice() {
        document.getElementById('modalOverlay').classList.remove('active');
        document.getElementById('choiceModal').classList.remove('active');
    }

    handleChoice(choiceId, optionIndex) {
        const choice = this.choices.find(c => c.id === choiceId);
        if (!choice || !choice.options[optionIndex]) return;

        const option = choice.options[optionIndex];

        // Применяем эффекты выбора
        Object.entries(option.effect).forEach(([stat, value]) => {
            if (this.stats[stat] !== undefined) {
                this.stats[stat] += value;
            }
        });

        // Создаем событие о выборе
        const event = {
            time: new Date().toLocaleTimeString(),
            text: `Принято решение: ${option.text}`,
            type: 'info'
        };

        this.events.unshift(event);
        if (this.events.length > 20) this.events.pop();

        this.saveEvents();
        this.updateEventsUI();

        // Удаляем обработанный выбор
        this.choices = this.choices.filter(c => c.id !== choiceId);
    }

    showNotification() {
        const bell = document.getElementById('notificationBell');
        const count = document.getElementById('notificationCount');

        if (bell && count) {
            bell.classList.add('has-notifications');
            const currentCount = parseInt(count.textContent) || 0;
            count.textContent = currentCount + 1;
        }
    }

    updateUI() {
        // Обновляем статистику в интерфейсе
        this.updateStatsUI();
        this.updateEventsUI();
    }

    updateStatsUI() {
        const statsContainer = document.getElementById('worldStats');
        if (!statsContainer) return;

        statsContainer.innerHTML = `
            <div class="stat-item">
                <span class="stat-label">Экономика:</span>
                <span class="stat-value">${Math.round(this.stats.economy)}%</span>
            </div>
            <div class="stat-bar-container">
                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${this.stats.economy}%"></div>
                </div>
            </div>
            
            <div class="stat-item">
                <span class="stat-label">Довольство:</span>
                <span class="stat-value">${Math.round(this.stats.satisfaction)}%</span>
            </div>
            <div class="stat-bar-container">
                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${this.stats.satisfaction}%"></div>
                </div>
            </div>
            
            <div class="stat-item">
                <span class="stat-label">Коррупция:</span>
                <span class="stat-value">${Math.round(this.stats.corruption)}%</span>
            </div>
            <div class="stat-bar-container">
                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${this.stats.corruption}%"></div>
                </div>
            </div>
            
            <div class="stat-item">
                <span class="stat-label">Риск восстания:</span>
                <span class="stat-value">${Math.round(this.stats.rebellionRisk)}%</span>
            </div>
            <div class="stat-bar-container">
                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${this.stats.rebellionRisk}%"></div>
                </div>
            </div>
        `;
    }

    updateEventsUI() {
        const eventsList = document.getElementById('eventsList');
        if (!eventsList) return;

        const recentEvents = this.events.slice(0, 10);

        eventsList.innerHTML = recentEvents.map(event => `
            <div class="event-item ${event.type}">
                <span class="event-time">${event.time}</span>
                <span class="event-text">${event.text}</span>
            </div>
        `).join('');
    }

    saveStats() {
        localStorage.setItem('worldStats', JSON.stringify(this.stats));
    }

    saveEvents() {
        localStorage.setItem('worldEvents', JSON.stringify(this.events));
    }

    loadSavedData() {
        try {
            const savedStats = localStorage.getItem('worldStats');
            const savedEvents = localStorage.getItem('worldEvents');

            if (savedStats) {
                this.stats = JSON.parse(savedStats);
            }

            if (savedEvents) {
                this.events = JSON.parse(savedEvents);
            }
        } catch (error) {
            console.error('Error loading saved data:', error);
        }
    }
}

// Экспортируем модуль для использования
window.SituationModule = SituationModule;