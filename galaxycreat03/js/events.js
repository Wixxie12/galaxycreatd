// js/events.js
class EventGenerator {
    constructor() {
        this.eventCategories = {
            population: [
                "Новая раса адаптировалась к местным условиям",
                "Межрасовая свадьба объединила две культуры",
                "Резкий рост рождаемости в одной из рас",
                "Эпидемия поразила отдаленные поселения",
                "Миграция населения в более благоприятные регионы"
            ],
            fauna: [
                "Обнаружен новый вид фантастических существ",
                "Хищники мигрируют, меняя баланс экосистемы",
                "Редкие животные начали размножаться в неволе",
                "Нашествие травоядных опустошило поля",
                "Появились гибриды разных видов животных"
            ],
            magic: [
                "Магический шторм пронесся над континентом",
                "Обнаружен древний артефакт огромной силы",
                "Маги начали исследования новых заклинаний",
                "Произошла утечка магической энергии",
                "Родился ребенок с необычными магическими способностями"
            ],
            technology: [
                "Изобретено новое устройство, упрощающее жизнь",
                "Технологическая авария на крупном производстве",
                "Ученые совершили прорыв в исследованиях",
                "Внедрена новая система управления ресурсами",
                "Обнаружены залежи редких полезных ископаемых"
            ],
            politics: [
                "Смена власти в одном из регионов",
                "Подписание межрасового договора о сотрудничестве",
                "Коррупционный скандал среди чиновников",
                "Народные волнения из-за непопулярных реформ",
                "Создание новой политической партии"
            ],
            conflicts: [
                "Пограничный конфликт между расами",
                "Восстание недовольных властью",
                "Террористический акт в столице",
                "Пиратские набеги на торговые пути",
                "Религиозный конфликт на почве верований"
            ],
            natural: [
                "Землетрясение изменило ландшафт региона",
                "Необычное природное явление привлекло ученых",
                "Извержение вулкана затронуло близлежащие поселения",
                "Наводнение разрушило инфраструктуру",
                "Рекордный урожай порадовал фермеров"
            ]
        };
    }

    generateRandomEvent(category = null) {
        const categories = category ? [category] : Object.keys(this.eventCategories);
        const selectedCategory = categories[Math.floor(Math.random() * categories.length)];
        const events = this.eventCategories[selectedCategory];
        const eventText = events[Math.floor(Math.random() * events.length)];

        // Определяем тип события
        let type = 'info';
        if (selectedCategory === 'conflicts') type = 'danger';
        if (selectedCategory === 'natural' && Math.random() > 0.5) type = 'warning';

        return {
            time: new Date().toLocaleTimeString(),
            text: eventText,
            type: type,
            category: selectedCategory
        };
    }

    generateEventBasedOnStats(stats) {
        let category = null;

        if (stats.aggression > 60) {
            category = 'conflicts';
        } else if (stats.satisfaction < 30) {
            category = 'politics';
        } else if (stats.economy > 70) {
            category = Math.random() > 0.5 ? 'technology' : 'population';
        } else if (stats.magicLevel > 60) {
            category = 'magic';
        } else if (stats.environment < 40) {
            category = 'natural';
        } else {
            // Случайная категория
            const categories = Object.keys(this.eventCategories);
            category = categories[Math.floor(Math.random() * categories.length)];
        }

        return this.generateRandomEvent(category);
    }
}

// Экспортируем класс
window.EventGenerator = EventGenerator;