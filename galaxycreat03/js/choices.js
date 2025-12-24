// js/choices.js
class ChoiceSystem {
    constructor() {
        this.choices = [];
        this.activeChoice = null;
        this.choiceCallbacks = {};
    }

    registerChoice(templateId, conditionCallback, choiceData) {
        this.choiceCallbacks[templateId] = {
            condition: conditionCallback,
            data: choiceData
        };
    }

    checkConditions(stats, worldData) {
        // Проверяем все зарегистрированные условия
        for (const [templateId, callback] of Object.entries(this.choiceCallbacks)) {
            if (callback.condition(stats, worldData)) {
                // Шанс срабатывания - 20%
                if (Math.random() < 0.2) {
                    return callback.data;
                }
            }
        }
        return null;
    }

    createChoice(text, options) {
        return {
            id: 'choice_' + Date.now(),
            text: text,
            options: options.map(opt => ({
                text: opt.text,
                effect: opt.effect || {},
                callback: opt.callback || null
            })),
            createdAt: Date.now(),
            expiresAt: Date.now() + 10000 // 10 секунд
        };
    }

    showChoice(choice) {
        this.activeChoice = choice;

        // Отправляем событие о новом выборе
        const event = new CustomEvent('newChoice', {
            detail: { choice: choice }
        });
        window.dispatchEvent(event);

        // Запускаем таймер
        this.startChoiceTimer(choice);
    }

    startChoiceTimer(choice) {
        setTimeout(() => {
            if (this.activeChoice && this.activeChoice.id === choice.id) {
                // Время вышло, выбираем случайный вариант
                this.makeChoice(Math.floor(Math.random() * choice.options.length));
            }
        }, 10000);
    }

    makeChoice(optionIndex) {
        if (!this.activeChoice) return;

        const choice = this.activeChoice;
        const option = choice.options[optionIndex];

        // Применяем эффекты
        if (option.effect) {
            // Отправляем событие с эффектами
            const effectEvent = new CustomEvent('choiceEffect', {
                detail: {
                    choiceId: choice.id,
                    optionIndex: optionIndex,
                    effects: option.effect
                }
            });
            window.dispatchEvent(effectEvent);
        }

        // Вызываем callback если есть
        if (option.callback) {
            option.callback();
        }

        // Создаем событие о выборе
        const event = new CustomEvent('choiceMade', {
            detail: {
                choiceId: choice.id,
                optionIndex: optionIndex,
                optionText: option.text
            }
        });
        window.dispatchEvent(event);

        // Очищаем активный выбор
        this.activeChoice = null;
    }

    initializeDefaultChoices() {
        // Регистрируем стандартные выборы

        // Конфликт рас
        this.registerChoice(
            'race_conflict',
            (stats, worldData) => {
                // Проверяем, есть ли разные расы
                const population = worldData.population;
                if (!population) return false;

                const races = Object.keys(population.races || {});
                return races.length >= 2 && stats.aggression > 40;
            },
            {
                text: "Конфликт между расами нарастает. Как поступить?",
                options: [
                    {
                        text: "Выступить миротворцем",
                        effect: { aggression: -15, satisfaction: +10, power: -5 }
                    },
                    {
                        text: "Поддержать сильнейшую расу",
                        effect: { aggression: +10, power: +10, satisfaction: -15 }
                    },
                    {
                        text: "Игнорировать конфликт",
                        effect: { aggression: +20, satisfaction: -10 }
                    }
                ]
            }
        );

        // Магический кризис
        this.registerChoice(
            'magic_crisis',
            (stats, worldData) => {
                const laws = worldData.laws || [];
                return stats.magicLevel > 70 && laws.includes('magic_unlimited');
            },
            {
                text: "Нестабильная магия угрожает катастрофой. Что делать?",
                options: [
                    {
                        text: "Ввести ограничения на магию",
                        effect: { magicLevel: -20, satisfaction: -10, technology: +10 }
                    },
                    {
                        text: "Исследовать феномен",
                        effect: { magicLevel: +10, technology: +5, rebellionRisk: +10 }
                    },
                    {
                        text: "Эвакуировать опасные зоны",
                        effect: { satisfaction: -15, economy: -10, environment: +5 }
                    }
                ]
            }
        );

        // Экономический выбор
        this.registerChoice(
            'economic_choice',
            (stats) => stats.economy < 40 && stats.corruption > 50,
            {
                text: "Экономика в упадке, коррупция процветает. Ваш план?",
                options: [
                    {
                        text: "Жесткие реформы",
                        effect: { economy: +20, corruption: -15, satisfaction: -10 }
                    },
                    {
                        text: "Внешние займы",
                        effect: { economy: +10, corruption: +5, satisfaction: +5 }
                    },
                    {
                        text: "Повысить налоги",
                        effect: { economy: +5, satisfaction: -20, rebellionRisk: +15 }
                    }
                ]
            }
        );

        // Экологический выбор
        this.registerChoice(
            'environmental_choice',
            (stats, worldData) => {
                const fauna = worldData.fauna || {};
                return stats.environment < 50 && fauna.predator > 60;
            },
            {
                text: "Хищники угрожают экосистеме. Как реагировать?",
                options: [
                    {
                        text: "Контролировать популяцию",
                        effect: { environment: +10, satisfaction: +5 }
                    },
                    {
                        text: "Создать заповедники",
                        effect: { environment: +15, economy: -5 }
                    },
                    {
                        text: "Дать природе идти своим путем",
                        effect: { environment: -10, aggression: +5 }
                    }
                ]
            }
        );
    }
}

// Экспортируем систему
window.ChoiceSystem = ChoiceSystem;