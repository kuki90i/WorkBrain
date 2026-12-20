const loadingStartedAt = performance.now();
const categories = [
  {
    id: "arithmetic",
    name: "Умножение и деление",
    short: "Счёт в уме",
    summary: "Скорость вычислений и разложение чисел",
    description:
      "Считай произведения и частные удобными шагами. После ответа увидишь короткий способ.",
    skill: "Устный счёт и числовые стратегии",
    tag: "вычислительная ошибка",
    group: "core",
    icon: '<path d="M5 5h14M12 2v6M5 12h14M5 19h14"/><path d="M6 2v6m12-6v6"/>',
  },
  {
    id: "fractions",
    name: "Дроби, десятичные и проценты",
    short: "Дроби и проценты",
    summary: "Доли, пропорции и изменение цены",
    description:
      "Переводи дроби, десятичные числа и проценты. Равные формы записи принимаются.",
    skill: "Чувство величины и пропорциональное мышление",
    tag: "ошибка с долями",
    group: "core",
    icon: '<path d="M5 4h5v5H5zM14 15h5v5h-5zM18 4 6 20"/>',
  },
  {
    id: "powers",
    name: "Степени и порядок действий",
    short: "Степени",
    summary: "Правила степеней и приоритет операций",
    description:
      "Разбирай выражения по порядку действий; после ошибки увидишь первый неверный шаг.",
    skill: "Алгебраические правила и последовательность действий",
    tag: "порядок действий",
    group: "core",
    icon: '<path d="M4 17 9 7l5 10M6 13h6M17 7h4v4h-4zM17 17h4"/>',
  },
  {
    id: "algebra",
    name: "Переменные, уравнения и функции",
    short: "Алгебра и функции",
    summary: "Уравнения, значения функции, наклон прямой",
    description:
      "Подставляй значения, решай уравнения и находи функцию по точкам.",
    skill: "Алгебра и моделирование зависимостей",
    tag: "ошибка в алгебре",
    group: "core",
    icon: '<path d="M5 5h14M7 12h10M9 19h6"/><path d="m8 9 8 6m0-6-8 6"/>',
  },
  {
    id: "logic",
    name: "Логика, множества и условия if",
    short: "Логика и множества",
    summary: "И, ИЛИ, НЕ, множества и таблицы истинности",
    description:
      "Читай логические условия, операции с множествами и строки таблицы истинности.",
    skill: "Булева логика и точное чтение условий",
    tag: "ошибка логики",
    group: "core",
    icon: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 7l3 9m5-9-3 9m-5-10h8"/>',
  },
  {
    id: "integer-ops",
    name: "Целочисленное деление и двоичная запись",
    short: "Деление и двоичный код",
    summary: "//, остаток, чётность и двоичная запись",
    description:
      "Тренируй целочисленное деление, остаток и переводы между системами счисления.",
    skill: "Целочисленная арифметика и представление данных",
    tag: "ошибка целочисленной арифметики",
    group: "core",
    icon: '<path d="M4 5h16M4 12h16M4 19h16"/><path d="M7 3v4m5 3v4m5 3v4"/>',
  },
  {
    id: "grids",
    name: "Перекрёстные уравнения и суммы",
    short: "Суммы в таблицах",
    summary: "Согласуй строки, столбцы и ограничения",
    description:
      "Решай арифметические сетки и таблицы сумм. Генератор проверяет единственность раскладки.",
    skill: "Многокомпонентное решение и проверка ограничений",
    tag: "пропущено ограничение сетки",
    group: "core",
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18m-18 6h18"/>',
  },
  {
    id: "code-trace",
    name: "Проследить код и найти ошибку",
    short: "Трассировка кода",
    summary: "Переменные, циклы и типичные ошибки",
    description:
      "Проследи короткую программу по строкам. После ответа получишь трассировку переменных.",
    skill: "Чтение кода и пошаговое исполнение",
    tag: "ошибка трассировки",
    group: "core",
    icon: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16"/>',
  },
  {
    id: "spatial-memory",
    name: "Зрительная память на расположение",
    short: "Память на расположение",
    summary: "Запоминай порядок клеток в сетке",
    description:
      "Клетки загораются по очереди; после показа повтори последовательность касаниями по сетке.",
    skill: "Зрительно-пространственная последовательность",
    tag: "ошибка расположения",
    group: "recall",
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18m-18 6h18"/>',
  },
  {
    id: "number-path",
    name: "Числовая дорожка",
    short: "Числовая дорожка",
    summary: "Заполняй результаты после каждого действия",
    description:
      "Пройди действия по порядку и введи промежуточное число в каждый круг.",
    skill: "Устный счёт, порядок действий и удержание результата",
    tag: "ошибка в числовой цепочке",
    group: "core",
    icon: '<circle cx="5" cy="12" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="19" cy="12" r="2.5"/><path d="M7.5 12h2m5 0h2"/>',
  },
  {
    id: "word-transform",
    name: "Преобразование слов из частей",
    short: "Преобразование слов",
    summary: "Прибавляй и удаляй части по очереди",
    description:
      "Изменяй строку по шагам: минус удаляет точное вхождение части, плюс добавляет её в конец.",
    skill: "Рабочая память, последовательность символов и строки",
    tag: "ошибка преобразования строки",
    group: "core",
    icon: '<path d="M4 6h16M6 12h12M8 18h8"/><path d="M5 4v4m14-4v4m-9 2v4m4 2v4"/>',
  },
  {
    id: "anagrams",
    name: "Анаграммы с подсказкой",
    short: "Анаграммы",
    summary: "Собирай слово из перемешанных букв",
    description:
      "Переставь буквы по смысловой подсказке; в сложном уровне объясни значение слова.",
    skill: "Работа с буквами, орфография и словарный запас",
    tag: "ошибка в анаграмме",
    group: "core",
    icon: '<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
  },

  {
    id: "color-memory",
    name: "Память на соответствия: цвет и действие",
    short: "Цвет и действие",
    summary: "Запомни связи и обновляй число по шагам",
    description:
      "Запомни значение каждого цвета, затем примени действия к стартовому числу.",
    skill: "Запоминание связей и обновление результата",
    tag: "ошибка соответствия",
    group: "recall",
    icon: '<circle cx="6" cy="7" r="3"/><circle cx="18" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/>',
  },
  {
    id: "sequence-memory",
    name: "Последовательности и обновление цифр",
    short: "Последовательности",
    summary: "Цифры вперёд, назад и команды с вычислением",
    description:
      "Запомни исчезающий ряд цифр или выполни последовательность арифметических команд.",
    skill: "Порядок элементов и удержание промежуточного результата",
    tag: "ошибка последовательности",
    group: "recall",
    icon: '<path d="M5 7h14M5 12h14M5 17h14"/><circle cx="8" cy="7" r="1"/><circle cx="14" cy="12" r="1"/><circle cx="10" cy="17" r="1"/>',
  },
];
const modeConfig = {
  easy: {
    label: "Лёгкий",
    count: 5,
    description: "Базовые шаги, небольшие числа и короткие последовательности.",
  },
  medium: {
    label: "Средний",
    count: 10,
    description:
      "Несколько действий, больше переменных и задачи на удержание порядка.",
  },
  hard: {
    label: "Сложный",
    count: 15,
    description:
      "Смешанные форматы, сложные условия и память вместе с вычислениями.",
  },
};
const wordTransformBank = {
  easy: [
    {
      start: "кот",
      ops: [
        ["−", "т"],
        ["+", "ша"],
        ["−", "а"],
        ["+", "ка"],
      ],
      answer: "кошка",
    },
    {
      start: "сок",
      ops: [
        ["−", "к"],
        ["+", "ва"],
      ],
      answer: "сова",
    },
    {
      start: "лист",
      ops: [
        ["−", "т"],
        ["+", "а"],
      ],
      answer: "лиса",
    },
    {
      start: "море",
      ops: [
        ["−", "е"],
        ["+", "я"],
      ],
      answer: "моря",
    },
    { start: "кот", ops: [["+", "ёнок"]], answer: "котёнок" },
    { start: "дом", ops: [["+", "ик"]], answer: "домик" },
    { start: "гриб", ops: [["+", "ок"]], answer: "грибок" },
    {
      start: "снег",
      ops: [
        ["−", "г"],
        ["+", "жок"],
      ],
      answer: "снежок",
    },
    {
      start: "берёз",
      ops: [
        ["−", "ёз"],
        ["+", "ёза"],
      ],
      answer: "берёза",
    },
    {
      start: "город",
      ops: [
        ["−", "д"],
        ["+", "да"],
      ],
      answer: "города",
    },
    {
      start: "окно",
      ops: [
        ["−", "но"],
        ["+", "на"],
      ],
      answer: "окна",
    },
    {
      start: "письм",
      ops: [
        ["−", "м"],
        ["+", "мо"],
      ],
      answer: "письмо",
    },
    {
      start: "кораб",
      ops: [
        ["−", "б"],
        ["+", "бль"],
      ],
      answer: "корабль",
    },
    {
      start: "огурец",
      ops: [
        ["−", "ец"],
        ["+", "цы"],
      ],
      answer: "огурцы",
    },
    { start: "лес", ops: [["+", "ной"]], answer: "лесной" },
  ],
  medium: [
    {
      start: "оп",
      ops: [
        ["−", "о"],
        ["+", "чес"],
        ["−", "с"],
        ["+", "ла"],
      ],
      answer: "пчела",
    },
    {
      start: "собак",
      ops: [
        ["−", "ак"],
        ["+", "ака"],
      ],
      answer: "собака",
    },
    {
      start: "берёз",
      ops: [
        ["−", "ёз"],
        ["+", "ёза"],
      ],
      answer: "берёза",
    },
    { start: "кнопк", ops: [["+", "а"]], answer: "кнопка" },
    { start: "солнц", ops: [["+", "е"]], answer: "солнце" },
    {
      start: "профессор",
      ops: [
        ["−", "ор"],
        ["+", "ия"],
      ],
      answer: "профессия",
    },
    {
      start: "телеф",
      ops: [
        ["+", "он"],
        ["+", "ный"],
      ],
      answer: "телефонный",
    },
    { start: "гитар", ops: [["+", "ист"]], answer: "гитарист" },
    { start: "машин", ops: [["+", "ист"]], answer: "машинист" },
    { start: "библиотек", ops: [["+", "арь"]], answer: "библиотекарь" },
    { start: "снежин", ops: [["+", "ка"]], answer: "снежинка" },
    {
      start: "компьютер",
      ops: [
        ["−", "ер"],
        ["+", "ерщик"],
      ],
      answer: "компьютерщик",
    },
    { start: "лес", ops: [["+", "ной"]], answer: "лесной" },
    {
      start: "перевод",
      ops: [
        ["−", "д"],
        ["+", "дчик"],
      ],
      answer: "переводчик",
    },
    {
      start: "шоколад",
      ops: [
        ["−", "ад"],
        ["+", "адка"],
      ],
      answer: "шоколадка",
    },
  ],
  hard: [
    {
      start: "гар",
      ops: [
        ["−", "а"],
        ["+", "ум"],
        ["−", "м"],
        ["+", "ша"],
      ],
      answer: "груша",
    },
    {
      start: "информатор",
      ops: [
        ["−", "атор"],
        ["+", "ация"],
      ],
      answer: "информация",
    },
    {
      start: "конструктор",
      ops: [
        ["−", "тор"],
        ["+", "ция"],
      ],
      answer: "конструкция",
    },
    {
      start: "разнообразный",
      ops: [
        ["−", "ный"],
        ["+", "ие"],
      ],
      answer: "разнообразие",
    },
    {
      start: "преобразовать",
      ops: [
        ["−", "овать"],
        ["+", "ование"],
      ],
      answer: "преобразование",
    },
    {
      start: "производить",
      ops: [
        ["−", "ить"],
        ["+", "ительность"],
      ],
      answer: "производительность",
    },
    {
      start: "исследовать",
      ops: [
        ["−", "овать"],
        ["+", "ование"],
      ],
      answer: "исследование",
    },
    {
      start: "обозначить",
      ops: [
        ["−", "ить"],
        ["+", "ение"],
      ],
      answer: "обозначение",
    },
    {
      start: "разработать",
      ops: [
        ["−", "ать"],
        ["+", "ка"],
      ],
      answer: "разработка",
    },
    {
      start: "международник",
      ops: [
        ["−", "ник"],
        ["+", "ный"],
      ],
      answer: "международный",
    },
    { start: "математич", ops: [["+", "еский"]], answer: "математический" },
    {
      start: "систематик",
      ops: [
        ["−", "ик"],
        ["+", "изация"],
      ],
      answer: "систематизация",
    },
    {
      start: "программист",
      ops: [
        ["−", "ист"],
        ["+", "ирование"],
      ],
      answer: "программирование",
    },
    {
      start: "перелёт",
      ops: [
        ["−", "ёт"],
        ["+", "ётчик"],
      ],
      answer: "перелётчик",
    },
    {
      start: "предупредить",
      ops: [
        ["−", "дить"],
        ["+", "ждение"],
      ],
      answer: "предупреждение",
    },
  ],
};
const anagramBank = {
  easy: [
    [
      "КРУГ",
      "КУГР",
      "Геометрическая фигура, все точки которой равно удалены от центра.",
      "Нарисуй круг циркулем.",
    ],
    [
      "КИНО",
      "КИОН",
      "Искусство создания и показа фильмов.",
      "Вечером мы пошли в кино.",
    ],
    ["МОРЕ", "ОРЕМ", "Большой солёный водоём.", "Летом мы купались в море."],
    [
      "КРОТ",
      "РТОК",
      "Небольшое животное, которое живёт под землёй.",
      "Крот прокладывает ходы в почве.",
    ],
    [
      "САЛО",
      "ОАСЛ",
      "Пища, приготовленная из жировой ткани свиньи.",
      "К салу подали ржаной хлеб.",
    ],
    [
      "КАРТА",
      "РАТКА",
      "Схема местности или изображение для навигации.",
      "На карте отмечен маршрут.",
    ],
    [
      "РЫБА",
      "ЫБАР",
      "Водное позвоночное животное с жабрами.",
      "Рыба плавает в реке.",
    ],
    ["РОЗА", "ОЗРА", "Цветок с шиповатым стеблем.", "На клумбе расцвела роза."],
    [
      "ВОЛК",
      "КВОЛ",
      "Хищное животное из семейства псовых.",
      "Волк живёт в лесу.",
    ],
    [
      "СТОЛ",
      "ЛОТС",
      "Предмет мебели с плоской поверхностью.",
      "Книга лежит на столе.",
    ],
    [
      "СНЕГ",
      "ГНЕС",
      "Замёрзшие осадки в виде белых хлопьев.",
      "Зимой выпал снег.",
    ],
    ["МАК", "КМА", "Растение с ярким красным цветком.", "В поле расцвёл мак."],
    [
      "СОН",
      "ОСН",
      "Состояние отдыха организма ночью.",
      "После прогулки мне приснился сон.",
    ],
    [
      "ТОК",
      "ОКТ",
      "Упорядоченное движение электрических зарядов.",
      "Электрический ток проходит по проводу.",
    ],
    [
      "ЛАМПА",
      "ПАЛАМ",
      "Прибор для освещения комнаты.",
      "Я включил лампу на столе.",
    ],
  ],
  medium: [
    ["ЯЙЦО", "ЦОЙЯ", "То, что несёт курица.", "Курица снесла яйцо."],
    [
      "УКРОП",
      "РОКПУ",
      "Душистая зелень, которой приправляют еду.",
      "Добавь укроп в салат.",
    ],
    [
      "КРАБ",
      "БАКР",
      "Морское животное с клешнями.",
      "Краб спрятался под камнем.",
    ],
    [
      "ТИГР",
      "ГРИТ",
      "Крупная полосатая хищная кошка.",
      "Тигр бесшумно шёл по траве.",
    ],
    [
      "АРБУЗ",
      "БРУАЗ",
      "Крупная сочная полосатая ягода.",
      "Летом мы разрезали арбуз.",
    ],
    [
      "СОСНА",
      "НАСОС",
      "Хвойное дерево с длинными иголками.",
      "Высокая сосна росла у дома.",
    ],
    [
      "ЛАСТИК",
      "СКАЛИТ",
      "Предмет, которым стирают карандашные линии.",
      "Ластик лежал рядом с тетрадью.",
    ],
    [
      "ПАРУС",
      "РУПАС",
      "Полотно, которое ловит ветер на лодке.",
      "Ветер наполнил парус.",
    ],
    [
      "РАНЕЦ",
      "НАРЕЦ",
      "Школьная сумка, которую носят за спиной.",
      "Ранец стоял у парты.",
    ],
    [
      "САПОГ",
      "ПОГАС",
      "Высокая обувь для дождя или холода.",
      "Сапог не промок в луже.",
    ],
    [
      "ТРАВА",
      "ВАРАТ",
      "Зелёные растения, покрывающие землю.",
      "После дождя трава стала яркой.",
    ],
    [
      "АДРЕС",
      "ДРСЕА",
      "Место, где живёт человек или находится дом.",
      "Напиши адрес на конверте.",
    ],
    [
      "ПИЛА",
      "ЛАПИ",
      "Инструмент с зубьями для распиливания дерева.",
      "Пила лежала в мастерской.",
    ],
    [
      "ЭКРАН",
      "КАРЭН",
      "Поверхность, на которой показывают изображение.",
      "На экране появился заголовок.",
    ],
    [
      "ЦВЕТОК",
      "ОВЕЦТК",
      "Часть растения с лепестками и тычинками.",
      "Пчела села на цветок.",
    ],
  ],
  hard: [
    [
      "АЛГОРИТМ",
      "ГОЛРИТМА",
      "Пошаговый способ решения задачи.",
      "Алгоритм сортирует числа по возрастанию.",
    ],
    [
      "СПРАВКА",
      "РКВАСПА",
      "Документ или короткое сообщение с нужными сведениями.",
      "Секретарь выдал справку о расписании.",
    ],
    [
      "ПРОФЕССИЯ",
      "ПИФРСЕОСЯ",
      "Вид трудовой деятельности, требующий знаний и умений.",
      "Её профессия — архитектор.",
    ],
    [
      "ПРЕОБРАЗОВАНИЕ",
      "ОПЕРЕВЗАНИБРА",
      "Изменение формы, вида или состояния чего-либо.",
      "Преобразование выражения упрощает вычисление.",
    ],
    [
      "РАЗРАБОТКА",
      "АРКЗАОРТБА",
      "Создание плана, программы или нового решения.",
      "Разработка приложения заняла месяц.",
    ],
    [
      "МАТЕМАТИКА",
      "КАТЕМИАТАМ",
      "Наука о числах, формах и закономерностях.",
      "Математика помогает описывать зависимости.",
    ],
    [
      "СИСТЕМАТИКА",
      "СИТЕСТАМАКИ",
      "Раздел науки о классификации объектов.",
      "Систематика распределяет виды по группам.",
    ],
    [
      "ПРЕДУПРЕЖДЕНИЕ",
      "ПРЕДУПРЕЖДЕНИЕ",
      "Сообщение о возможной опасности или ошибке.",
      "Программа показала предупреждение.",
    ],
    [
      "ПРОИЗВОДИТЕЛЬНОСТЬ",
      "ВРОПЗИОДЛТЕЬНОСТЬ",
      "Количество результата за единицу времени.",
      "Мы измерили производительность команды.",
    ],
    [
      "ИССЛЕДОВАНИЕ",
      "СЛЕДОВАНИЕИС",
      "Систематическое изучение предмета или явления.",
      "Исследование подтвердило гипотезу.",
    ],
    [
      "КОНСТРУКЦИЯ",
      "КОНСТРУКЦИЯ",
      "Строение и взаимное расположение частей предмета.",
      "Инженер проверил конструкцию моста.",
    ],
    [
      "ИНФОРМАЦИЯ",
      "ФОРМАЦИЯИН",
      "Сведения об окружающем мире.",
      "Информация хранится в файле.",
    ],
    [
      "ОБОЗНАЧЕНИЕ",
      "ОБОЗНАЧЕНИЕ",
      "Знак или название, которым что-то отмечают.",
      "В формуле это обозначение переменной.",
    ],
    [
      "МЕЖДУНАРОДНЫЙ",
      "НАРОДМЕЖДУНЫЙ",
      "Относящийся к отношениям между странами.",
      "Состоялся международный турнир.",
    ],
    [
      "ОРФОГРАФИЯ",
      "ГРАФОРОФИЯ",
      "Правила написания слов.",
      "Орфография помогает писать грамотно.",
    ],
  ],
};

const STORAGE_KEY = "workbrain-data-v1";
function todayAtMidnight() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}
function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function monthKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function validDateKey(key) {
  if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const d = new Date(`${key}T00:00:00`);
  return !Number.isNaN(d.getTime()) && dateKey(d) === key;
}
function plusDays(key, n) {
  const d = new Date(`${key}T00:00:00`);
  d.setDate(d.getDate() + n);
  return dateKey(d);
}
function freshState() {
  const now = todayAtMidnight();
  return {
    version: 1,
    startDate: dateKey(now),
    monthKey: monthKey(now),
    totalSolved: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    streakDays: 0,
    monthSolved: 0,
    activity: {},
    byCategory: Object.fromEntries(
      categories.map((c) => [c.id, { solved: 0, attempted: 0 }]),
    ),
    errorCounts: {},
    reviewQueue: [],
  };
}
function int0(v) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved?.version === 1 && saved.activity) {
        const base = freshState(),
          byCategory = {};
        for (const c of categories) {
          const x = saved.byCategory?.[c.id] || {};
          byCategory[c.id] = {
            solved: int0(x.solved ?? x.correct ?? 0),
            attempted: int0(x.attempted ?? x.solved ?? x.correct ?? 0),
          };
        }
        const valid = new Set(categories.map((c) => c.id)),
          errorCounts = Object.fromEntries(
            Object.entries(saved.errorCounts || {}).filter(([key]) =>
              valid.has(key.split(":")[0]),
            ),
          ),
          reviewQueue = (
            Array.isArray(saved.reviewQueue) ? saved.reviewQueue : []
          ).filter((x) => valid.has(x.categoryId)),
          activity = { ...saved.activity };
        for (const [key, record] of Object.entries(activity)) {
          if (typeof record !== "object") {
            const level = int0(record);
            activity[key] = {
              level,
              solved: level >= 2 ? 2 : 0,
              attempted: level >= 2 ? 2 : level ? 1 : 0,
            };
          }
        }
        const firstActivityDate = Object.keys(activity)
            .filter(validDateKey)
            .sort()[0],
          startDate = validDateKey(saved.startDate)
            ? saved.startDate
            : firstActivityDate || base.startDate,
          data = {
            ...base,
            ...saved,
            startDate,
            activity,
            totalSolved: int0(saved.totalCorrect ?? saved.totalSolved),
            totalCorrect: int0(saved.totalCorrect ?? saved.totalSolved),
            totalAnswered: int0(saved.totalAnswered ?? saved.totalSolved),
            monthKey: saved.monthKey || base.monthKey,
            monthSolved:
              saved.monthKey === base.monthKey ? int0(saved.monthSolved) : 0,
            errorCounts,
            reviewQueue,
            byCategory,
          };
        const today = dateKey(todayAtMidnight());
        if (!data.activity[today] && !data.activity[plusDays(today, -1)])
          data.streakDays = 0;
        return data;
      }
    }
  } catch (e) {
    console.warn("Не удалось прочитать локальную статистику", e);
  }
  const blank = freshState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blank));
  } catch (e) {}
  return blank;
}
let data = loadState();
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Не удалось сохранить статистику", e);
  }
}
function categoryById(id) {
  return categories.find((c) => c.id === id) || categories[0];
}
function catData(c) {
  return data.byCategory[c.id] || { solved: 0, attempted: 0 };
}
function accuracyFor(c) {
  const d = catData(c);
  return d.attempted ? Math.round((d.solved / d.attempted) * 100) : 0;
}
function allAccuracy() {
  return data.totalAnswered
    ? Math.round((data.totalCorrect / data.totalAnswered) * 100)
    : 0;
}
function goalTarget() {
  let n = 16;
  while (data.totalSolved >= n) n *= 2;
  return n;
}
function renderTotals() {
  const accuracy = allAccuracy(),
    header = document.querySelector(".header-streak span");
  if (header) header.textContent = `${int0(data.streakDays)} дней`;
  const hAcc = document.querySelector("#screen-home .mini-stat:first-child>b");
  if (hAcc) hAcc.innerHTML = `${accuracy}<span>%</span>`;
  const solved = document.querySelector(
    "#screen-home .mini-stat:nth-child(2)>b",
  );
  if (solved) solved.textContent = int0(data.totalSolved);
  const big = document.querySelector("#screen-home .big-stat");
  if (big) big.textContent = int0(data.totalSolved);
  const month = document.querySelector("#screen-home .progress-caption");
  if (month) month.textContent = `${int0(data.monthSolved)} задач за месяц`;
  const cards = document.querySelectorAll("#screen-stats .overview-card");
  if (cards.length >= 3) {
    cards[0].querySelector("b").innerHTML =
      `${int0(data.streakDays)} <em>дней</em>`;
    cards[1].querySelector("b").innerHTML = `${accuracy}<em>%</em>`;
    const target = goalTarget(),
      pct = Math.min(100, Math.round((data.totalSolved / target) * 100)),
      wide = cards[2];
    wide.querySelector("b").textContent = int0(data.totalSolved);
    wide.querySelector(".overview-note").textContent =
      `${int0(data.totalSolved)} / ${target} · ${pct}%`;
    const fill = wide.querySelector(".progress-track i");
    if (fill) fill.style.width = `${pct}%`;
  }
  let reached = 0;
  document.querySelectorAll("#screen-home .milestone").forEach((el) => {
    const yes = data.totalSolved >= Number(el.textContent);
    el.classList.toggle("reached", yes);
    if (yes) reached++;
  });
  const line = document.querySelector("#screen-home .milestone-line i");
  if (line)
    line.style.width = `${reached ? Math.min(100, ((reached - 1) / 4) * 100) : 0}%`;
}
function calendarRange() {
  const today = todayAtMidnight(),
    todayKey = dateKey(today),
    first = validDateKey(data.startDate) ? data.startDate : todayKey,
    toOrdinal = (key) => {
      const [year, month, day] = key.split("-").map(Number);
      return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
    },
    elapsed = Math.max(0, toOrdinal(todayKey) - toOrdinal(first)),
    cycleIndex = Math.floor(elapsed / 75),
    cycleStart = plusDays(first, cycleIndex * 75),
    days = Array.from({ length: 75 }, (_, i) => {
      const key = plusDays(cycleStart, i),
        day = new Date(`${key}T00:00:00`),
        record = data.activity?.[key],
        level = Number(
          record && typeof record === "object" ? record.level : record || 0,
        );
      return {
        day,
        key,
        level,
        today: key === todayKey,
        future: key > todayKey,
      };
    });
  days.cycleNumber = cycleIndex + 1;
  days.dayNumber = (elapsed % 75) + 1;
  return days;
}
function renderCalendar(el, days) {
  const fragment = document.createDocumentFragment();
  days.forEach(({ day, level, today, future }) => {
    const cell = document.createElement("i"),
      label = day.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
      });
    cell.className = "empty-day";
    if (level >= 2) cell.classList.add("good");
    else if (level === 1) cell.classList.add("okay");
    if (today) cell.classList.add("today");
    if (future) cell.classList.add("future-day");
    cell.title = `${label}${today ? " · сегодня" : future ? " · ещё не наступил" : ""}${level >= 2 ? " · отлично" : level === 1 ? " · неплохо" : ""}`;
    cell.setAttribute("aria-label", cell.title);
    fragment.appendChild(cell);
  });
  el.replaceChildren(fragment);
}
function renderCalendars() {
  const days = calendarRange();
  document
    .querySelectorAll("[data-cycle-caption]")
    .forEach(
      (el) =>
        (el.textContent = `ЦИКЛ ${days.cycleNumber} · ДЕНЬ ${days.dayNumber} ИЗ 75`),
    );
  document
    .querySelectorAll("[data-calendar]")
    .forEach((el) => renderCalendar(el, days));
}
function renderTaskCards() {
  const root = document.getElementById("task-grid");
  if (!root) return;
  root.innerHTML = categories
    .map((c) => {
      const solved = int0(catData(c).solved),
        accuracy = accuracyFor(c);
      return `<article class="task-card" data-open-task="${c.id}" tabindex="0" role="button" aria-label="Выбрать сложность: ${c.name}"><div class="task-card-top"><span class="task-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${c.icon}</svg></span><button class="task-arrow" type="button" aria-label="Открыть задания: ${c.name}"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></button></div><h3>${c.short}</h3><span class="task-summary">${c.summary}</span><div class="task-rating"><div class="task-card-foot"><span>Решаемость</span><b>${accuracy}%</b></div><div class="task-progress"><i style="width:${accuracy}%"></i></div><span class="task-solved-count">${solved} задач решено</span></div></article>`;
    })
    .join("");
}
function renderAccuracyList() {
  const root = document.getElementById("accuracy-list");
  if (root)
    root.innerHTML = categories
      .map((c) => {
        const acc = accuracyFor(c);
        return `<div class="accuracy-item"><span class="accuracy-name">${c.name}</span><span class="accuracy-bar"><i style="width:${acc}%"></i></span><span class="accuracy-value">${(acc / 100).toFixed(1)}</span></div>`;
      })
      .join("");
}
function shuffledInit() {
  renderCalendars();
  renderTaskCards();
  renderAccuracyList();
  renderTotals();
}
function shuffled(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
function qobj(
  categoryId,
  question,
  detail,
  options,
  answer,
  explanation,
  tag,
  extra = {},
) {
  return {
    categoryId,
    question,
    detail,
    options,
    answer,
    explanation,
    tag,
    ...extra,
  };
}
const choose = (list) => list[Math.floor(Math.random() * list.length)];
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const fmt = (value) => Number(value).toLocaleString("ru-RU");
function answerOptions(correct, candidates) {
  const options = [String(correct)];
  for (const candidate of shuffled(candidates.map(String))) {
    if (candidate !== String(correct) && !options.includes(candidate))
      options.push(candidate);
    if (options.length === 4) break;
  }
  const fallbacks = [
    "Нельзя определить по условию",
    "Ни один из остальных ответов",
    "Зависит от дополнительных данных",
  ];
  for (const filler of fallbacks) {
    if (options.length === 4) break;
    if (!options.includes(filler) && filler !== String(correct))
      options.push(filler);
  }
  return shuffled(options);
}
function numOptions(correct) {
  const key = Number.isInteger(correct)
    ? String(correct)
    : formatDecimal(correct);
  return answerOptions(
    key,
    [
      correct + 1,
      correct - 1,
      correct * 2,
      Math.round(correct / 2),
      correct + 10,
      correct - 10,
    ].map((value) =>
      Number.isInteger(value) ? String(value) : formatDecimal(value),
    ),
  );
}
function bitOptions(correct) {
  const set = new Set([correct]);
  for (let i = 0; i < correct.length && set.size < 4; i++)
    set.add(
      correct.slice(0, i) +
        (correct[i] === "0" ? "1" : "0") +
        correct.slice(i + 1),
    );
  return shuffled([...set]);
}
function applyColorAction(value, op) {
  if (op === "×2") return value * 2;
  if (op === "×3") return value * 3;
  if (op === "÷2") return value / 2;
  if (op === "÷3") return value / 3;
  if (op.startsWith("−")) return value - Number(op.slice(1));
  if (op.startsWith("+")) return value + Number(op.slice(1));
  return value;
}
function formatDecimal(value) {
  return String(Number(value.toFixed(4))).replace(".", ",");
}
function makeGridPuzzle(level) {
  if (level === "easy") {
    const A = rand(1, 8),
      B = rand(1, 9),
      C = rand(1, 9),
      s1 = A + B,
      s2 = B + C,
      s3 = A + C,
      answer = String(A);
    return qobj(
      "grids",
      "Заполни перекрёстные уравнения: чему равна клетка A?",
      `┌─────┬─────┐\n│ A + B = ${s1} │\n│ B + C = ${s2} │\n│ A + C = ${s3} │\n└─────┴─────┘\nНайди A, B и C, используя все три условия.`,
      numOptions(A),
      answer,
      `Сложи первое и третье уравнения и вычти второе: 2A = ${s1} + ${s3} − ${s2} = ${2 * A}, значит A = ${A}.`,
      "связанные уравнения",
      {
        numericAnswer: A,
        visual: "cross-equations",
        crossEquations: { A, B, C, s1, s2, s3 },
        firstWrongStep:
          "Сначала сложи два уравнения с A и вычти уравнение без A; затем раздели результат на 2.",
      },
    );
  }
  const n = 5,
    grid = Array.from({ length: n }, () =>
      Array.from({ length: n }, () => rand(1, 9)),
    );
  if (level === "medium") {
    const blanks = shuffled([0, 1, 2, 3, 4]),
      rowSums = grid.map((row) => row.reduce((sum, value) => sum + value, 0)),
      colSums = Array.from({ length: n }, (_, col) =>
        grid.reduce((sum, row) => sum + row[col], 0),
      ),
      givens = grid.map((row, r) =>
        row.map((value, c) => (blanks[r] === c ? null : value)),
      ),
      rowSolutions = rowSums.map((target, r) =>
        Array.from({ length: 9 }, (_, i) => i + 1).filter(
          (candidate) =>
            givens[r].reduce((sum, value) => sum + (value ?? candidate), 0) ===
            target,
        ),
      );
    if (
      !rowSolutions.every(
        (solutions, r) =>
          solutions.length === 1 && solutions[0] === grid[r][blanks[r]],
      ) ||
      !colSums.every(
        (target, col) =>
          givens.reduce(
            (sum, row, r) => sum + (row[col] ?? rowSolutions[r][0]),
            0,
          ) === target,
      )
    )
      throw new Error("Сгенерирована неоднозначная таблица сумм.");
    const answer = grid.map((row) => row.join(" ")).join("\n"),
      detail = `Сетка 5×5 · суммы строк: ${rowSums.join(" · ")}\nСуммы столбцов: ${colSums.join(" · ")}\n${givens.map((row) => row.map((value) => (value === null ? "?" : value)).join(" ")).join("\n")}\nВ каждой строке один пропуск; проверь ответ по суммам столбцов.`;
    const alternatives = [];
    for (let i = 0; i < 3; i++) {
      const altered = grid.map((row) => row.slice()),
        r = i,
        c = blanks[r];
      altered[r][c] =
        altered[r][c] === 9 ? 1 : ((altered[r][c] - 1 + i + 1) % 9) + 1;
      alternatives.push(altered.map((row) => row.join(" ")).join("\n"));
    }
    return qobj(
      "grids",
      "Выбери единственное заполнение, которое совпадает с суммами строк и столбцов.",
      detail,
      shuffled([answer, ...alternatives]),
      answer,
      `В каждой строке единственный пропуск: вычти сумму четырёх известных чисел из цели строки. Затем сверь пять сумм столбцов. Так получается единственная таблица.`,
      "не выполнена сумма",
      {
        firstWrongStep:
          "В строке с пропуском вычти сумму известных чисел из её итога; после заполнения проверь каждый столбец.",
      },
    );
  }
  const targetPairs = Array.from({ length: n }, () =>
      shuffled([0, 1, 2, 3, 4]).slice(0, 2),
    ),
    targets = Array.from({ length: n }, (_, col) =>
      targetPairs.reduce(
        (sum, pair, row) => sum + (pair.includes(col) ? grid[row][col] : 0),
        0,
      ),
    ),
    givens = Array.from({ length: n }, () => Array(n).fill(null));
  const allPairs = Array.from({ length: n }, () => {
    const pairs = [];
    for (let a = 0; a < n; a++)
      for (let b = a + 1; b < n; b++) pairs.push([a, b]);
    return pairs;
  });
  function allowedPairs(row) {
    return allPairs[row].filter((pair) =>
      givens[row].every(
        (state, col) => state === null || state === Number(pair.includes(col)),
      ),
    );
  }
  function countSolutions(limit = 2) {
    let count = 0;
    function search(row, sums) {
      if (count >= limit) return;
      if (row === n) {
        if (sums.every((sum, col) => sum === targets[col])) count++;
        return;
      }
      for (const pair of allowedPairs(row)) {
        const next = sums.slice();
        pair.forEach((col) => (next[col] += grid[row][col]));
        let possible = true;
        for (let col = 0; col < n; col++) {
          let maximum = next[col];
          for (let future = row + 1; future < n; future++) {
            const options = allowedPairs(future);
            if (!options.length) {
              possible = false;
              break;
            }
            maximum += Math.max(
              ...options.map((choice) =>
                choice.includes(col) ? grid[future][col] : 0,
              ),
            );
          }
          if (next[col] > targets[col] || maximum < targets[col]) {
            possible = false;
            break;
          }
        }
        if (possible) search(row + 1, next);
        if (count >= limit) return;
      }
    }
    search(0, [0, 0, 0, 0, 0]);
    return count;
  }
  for (const [row, col] of shuffled(
    Array.from({ length: n * n }, (_, i) => [Math.floor(i / n), i % n]),
  )) {
    givens[row][col] = Number(targetPairs[row].includes(col));
    if (countSolutions() === 1) break;
  }
  const encode = (pairs) =>
      grid
        .map((values, row) =>
          values
            .map(
              (value, col) => `${pairs[row].includes(col) ? "+" : ""}${value}`,
            )
            .join(" "),
        )
        .join("\n"),
    answer = encode(targetPairs),
    alternatives = [];
  for (let attempt = 0; alternatives.length < 3 && attempt < 600; attempt++) {
    const candidate = [];
    let valid = true;
    for (let row = 0; row < n; row++) {
      const pairs = allowedPairs(row);
      if (!pairs.length) {
        valid = false;
        break;
      }
      candidate.push(choose(pairs));
    }
    if (
      !valid ||
      candidate.some((pair, row) =>
        [0, 1, 2, 3, 4].some(
          (col) =>
            givens[row][col] !== null &&
            givens[row][col] !== pair.includes(col),
        ),
      )
    )
      continue;
    const totals = Array.from({ length: n }, (_, col) =>
        candidate.reduce(
          (sum, pair, row) => sum + (pair.includes(col) ? grid[row][col] : 0),
          0,
        ),
      ),
      encoded = encode(candidate);
    if (
      encoded !== answer &&
      !totals.every((value, col) => value === targets[col]) &&
      !alternatives.includes(encoded)
    )
      alternatives.push(encoded);
  }
  while (alternatives.length < 3) {
    const candidate = targetPairs.map((pair) => pair.slice()),
      row = rand(0, 4),
      available = [0, 1, 2, 3, 4].filter(
        (col) => !candidate[row].includes(col),
      );
    candidate[row] = [candidate[row][0], choose(available)].sort(
      (a, b) => a - b,
    );
    const encoded = encode(candidate);
    if (encoded !== answer && !alternatives.includes(encoded))
      alternatives.push(encoded);
  }
  const gridClues = grid
    .map((values, row) =>
      values
        .map((value, col) =>
          givens[row][col] === null
            ? `?${value}`
            : givens[row][col]
              ? `+${value}`
              : `−${value}`,
        )
        .join(" "),
    )
    .join("\n");
  const detail = `Числовая сетка 5×5 · выбери ровно два числа в каждой строке.\nСуммы выбранных чисел по столбцам: ${targets.join(" · ")}\n+N — выбрана, −N — не выбрана, ?N — реши сам.\n${gridClues}\nНайди раскладку без угадывания: начни со столбца, где меньше неизвестных.`;
  return qobj(
    "grids",
    "Какая раскладка выполняет все суммы и ограничение строк?",
    detail,
    shuffled([answer, ...alternatives]),
    answer,
    `В каждой строке отмечены ровно два числа. Складывай выбранные значения по столбцам: получатся цели ${targets.join(", ")}. Генератор проверил ограничения и оставил ровно одно решение.`,
    "не выполнена сумма",
    {
      firstWrongStep:
        "Сначала фиксируй клетки, которые уже отмечены + или −. Затем для столбца с наименьшим числом неизвестных сравни остаток с целевой суммой.",
    },
  );
}
function makeQuestion(id, level, step) {
  const tier = { easy: 0, medium: 1, hard: 2 }[level] ?? 0;
  if (id === "number-path") {
    let start, ops;
    if (step === 0) {
      const examples = {
        easy: {
          start: 18,
          ops: [
            { kind: "subtract", value: 7 },
            { kind: "add", value: 9 },
            { kind: "subtract", value: 4 },
            { kind: "add", value: 6 },
          ],
        },
        medium: {
          start: 12,
          ops: [
            { kind: "multiply", value: 3 },
            { kind: "subtract", value: 8 },
            { kind: "divide", value: 2 },
            { kind: "add", value: 5 },
          ],
        },
        hard: {
          start: -6,
          ops: [
            { kind: "multiply", value: -3 },
            { kind: "add", value: 12 },
            { kind: "divide", value: 2 },
            { kind: "subtract", value: 5 },
          ],
        },
      };
      ({ start, ops } = examples[level]);
    } else if (tier === 0) {
      start = rand(12, 34);
      ops = [
        { kind: "subtract", value: rand(2, 9) },
        { kind: "add", value: rand(3, 11) },
        { kind: "subtract", value: rand(1, 7) },
        { kind: "add", value: rand(2, 9) },
      ];
    } else if (tier === 1) {
      start = rand(2, 12) * 2;
      ops = [
        { kind: "multiply", value: choose([2, 3, 4]) },
        { kind: "subtract", value: rand(1, 5) * 2 },
        { kind: "divide", value: 2 },
        { kind: "add", value: rand(2, 9) },
      ];
    } else {
      start = -rand(2, 12);
      ops = [
        { kind: "multiply", value: -choose([2, 3, 4]) },
        { kind: "add", value: rand(1, 8) * 2 },
        { kind: "divide", value: 2 },
        { kind: "subtract", value: rand(2, 9) },
      ];
    }
    const label = (op) =>
        op.kind === "add"
          ? `+${op.value}`
          : op.kind === "subtract"
            ? `−${op.value}`
            : op.kind === "multiply"
              ? `×${op.value < 0 ? `(−${Math.abs(op.value)})` : op.value}`
              : `÷${op.value}`,
      steps = [];
    let result = start;
    for (const op of ops) {
      result =
        op.kind === "add"
          ? result + op.value
          : op.kind === "subtract"
            ? result - op.value
            : op.kind === "multiply"
              ? result * op.value
              : result / op.value;
      steps.push({ label: label(op), result });
    }
    const explanation = `Путь: ${start} ${steps.map((x, i) => `${x.label} = ${x.result}`).join(" → ")}. Конечный результат: ${result}.`;
    return qobj(
      id,
      `Старт ${start}. Пройди дорожку по порядку и заполни каждый круг.`,
      `В каждом круге введи результат сразу после указанного действия.`,
      [],
      String(result),
      explanation,
      "ошибка в числовой цепочке",
      {
        visual: "number-path",
        path: { start, steps },
        pathResults: steps.map((x) => x.result),
        firstWrongStep:
          "Сравни промежуточные числа по порядку: сначала проверь действие между стартом и первым кругом.",
      },
    );
  }
  if (id === "word-transform") {
    const pool = wordTransformBank[level],
      item = pool[((step % pool.length) + pool.length) % pool.length];
    let value = item.start;
    const results = [];
    for (const [sign, part] of item.ops) {
      if (sign === "+") value += part;
      else {
        const at = value.indexOf(part);
        if (at < 0)
          throw new Error(`Часть «${part}» отсутствует в строке «${value}».`);
        value = value.slice(0, at) + value.slice(at + part.length);
      }
      results.push(value);
    }
    if (value !== item.answer)
      throw new Error(`Некорректная цепочка слова: ${value} ≠ ${item.answer}.`);
    const flow = [
        item.start,
        ...item.ops.map(([sign, part]) => `${sign} ${part}`),
      ].join("   →   "),
      options = answerOptions(
        item.answer,
        pool.map((x) => x.answer),
      );
    return qobj(
      id,
      "Выполни операции по очереди. Какое слово получится?",
      `− удаляет первое точное вхождение части; + добавляет её в конец.\n${flow}`,
      options,
      item.answer,
      `Старт: «${item.start}». ${item.ops.map(([sign, part], i) => `${sign}${part} → «${results[i]}»`).join("; ")}. Получилось слово «${item.answer}».`,
      "ошибка преобразования строки",
      {
        visual: "word-transform",
        wordFlow: { start: item.start, ops: item.ops, results },
        firstWrongStep:
          "На первом шаге проверь знак операции и точное вхождение букв: минус удаляет только указанную часть.",
      },
    );
  }
  if (id === "anagrams") {
    const pool = anagramBank[level],
      item = pool[((step % pool.length) + pool.length) % pool.length];
    let letters =
      step === 0 &&
      item[0] === { easy: "КРУГ", medium: "ЯЙЦО", hard: "АЛГОРИТМ" }[level]
        ? item[1]
        : shuffled([...item[0]]).join("");
    if (letters === item[0])
      letters = [...letters.slice(1), letters[0]].join("");
    const meaningOptions = answerOptions(
        item[2],
        pool.map((x) => x[2]),
      ),
      explanation = `«${item[0].toLowerCase()}» — ${item[2].toLowerCase()} Пример: «${item[3]}»`;
    return qobj(
      id,
      "Переставь буквы и собери слово по подсказке.",
      `Подсказка: ${item[2]}`,
      [],
      item[0],
      explanation,
      "ошибка в анаграмме",
      {
        visual: "anagram",
        anagram: { letters: [...letters], hint: item[2], word: item[0] },
        meaningCheck:
          tier === 2
            ? {
                word: item[0],
                meaning: item[2],
                options: meaningOptions,
                sentence: item[3],
              }
            : null,
        firstWrongStep:
          "Сверь каждую букву с подсказкой; каждую карточку можно использовать ровно один раз.",
      },
    );
  }
  if (id === "arithmetic") {
    const divide = Math.random() < 0.35;
    let a, b, answer, question, explanation;
    if (tier === 0) {
      if (divide) {
        b = choose([7, 8, 12, 14, 16, 18, 25]);
        const quotient = rand(12, 80);
        a = b * quotient;
        answer = quotient;
        question = `${a} ÷ ${b} = ?`;
        explanation = `Проверь умножением: ${b} × ${quotient} = ${a}.`;
      } else {
        a = rand(8, 48) * 4;
        b = 25;
        answer = a * b;
        question = `${a} × ${b} = ?`;
        explanation = `Умножение на 25 удобно заменить делением на 4 и умножением на 100: ${a} ÷ 4 × 100 = ${answer}.`;
      }
    } else if (tier === 1) {
      if (divide) {
        b = rand(12, 39);
        const quotient = rand(20, 64);
        a = b * quotient;
        answer = quotient;
        question = `${a} ÷ ${b} = ?`;
        explanation = `Разложи частное: ${a} = ${b} × ${quotient}, поэтому ответ ${quotient}.`;
      } else {
        a = rand(21, 89);
        b = rand(14, 39);
        answer = a * b;
        question = `${a} × ${b} = ?`;
        explanation = `Разложи ${b} на десятки и единицы: ${a} × ${Math.floor(b / 10) * 10} + ${a} × ${b % 10} = ${answer}.`;
      }
    } else if (divide) {
      b = rand(24, 96);
      const quotient = rand(80, 450);
      a = b * quotient;
      answer = quotient;
      question = `${fmt(a)} ÷ ${b} = ?`;
      explanation = `Разложи делимое как ${b} × ${quotient}; проверка умножением даёт ${fmt(a)}.`;
    } else {
      a = choose([999, 1001, 997, 1005, rand(300, 999)]);
      b = rand(23, 87);
      answer = a * b;
      question = `${fmt(a)} × ${b} = ?`;
      explanation =
        a === 999
          ? `Представь 999 как 1000 − 1: ${b} × 1000 − ${b} = ${fmt(answer)}.`
          : `Разложи множитель на удобные части и сложи частичные произведения: ${fmt(answer)}.`;
    }
    const distractors = [
      answer + b,
      answer - b,
      answer + 10,
      answer * 2,
      Math.round(answer / 10) * 10,
    ];
    return qobj(
      id,
      question,
      "Считай устно; выбери точный результат.",
      numOptions(answer),
      String(answer),
      explanation,
      "ошибка счёта",
      {
        numericAnswer: answer,
        firstWrongStep:
          "Сначала проверь разложение множителя или обратное умножение для деления.",
      },
    );
  }
  if (id === "fractions") {
    if (tier === 0) {
      const sample = Math.random() < 0.2,
        d1 = sample ? 4 : choose([2, 4, 8]),
        d2 = sample ? 8 : choose([4, 8, 16]),
        n1 = sample ? 3 : rand(1, d1 - 1),
        n2 = sample ? 5 : rand(1, d2 - 1),
        den = Math.max(d1, d2),
        numerator = n1 * (den / d1) + n2 * (den / d2),
        gcd = (a, b) => (b ? gcd(b, a % b) : a),
        reduced = numerator / gcd(numerator, den),
        base = numerator / den,
        answer = formatDecimal(base),
        exact = `${reduced}/${den / gcd(numerator, den)}`,
        question = `${n1}/${d1} + ${n2}/${d2} = ?`;
      return qobj(
        id,
        question,
        "Числовая прямая: 0 ───── 1 ───── 2\nПолосы дробей помогают сравнить части.",
        [],
        `${exact} = ${answer}`,
        `Приведи дроби к знаменателю ${den}: ${n1}/${d1} = ${n1 * (den / d1)}/${den}, ${n2}/${d2} = ${n2 * (den / d2)}/${den}. Сумма ${numerator}/${den} = ${exact} = ${answer}.`,
        "сложение дробей",
        {
          inputMode: true,
          numericAnswer: base,
          firstWrongStep: `Сначала приведи обе дроби к общему знаменателю ${den}; складывай числители, а не знаменатели.`,
          visual: "fraction",
          fractions: [
            { numerator: n1, denominator: d1 },
            { numerator: n2, denominator: d2 },
          ],
        },
      );
    }
    if (tier === 1) {
      const a = choose([2.4, 1.8, 3.6, 4.2]),
        divisor = choose([0.06, 0.03, 0.12]),
        answer = Number((a / divisor).toFixed(2));
      return qobj(
        id,
        `${formatDecimal(a)} ÷ ${formatDecimal(divisor)} = ?`,
        "Сдвинь запятую в обоих числах на одинаковое число разрядов.",
        numOptions(answer),
        String(answer),
        `Умножь оба числа на 100: ${formatDecimal(a * 100)} ÷ ${formatDecimal(divisor * 100)} = ${answer}.`,
        "десятичный разряд",
        {
          numericAnswer: answer,
          firstWrongStep:
            "Умножь делимое и делитель на 100, чтобы убрать десятичную запятую из делителя, затем раздели.",
        },
      );
    }
    const basePrice = rand(120, 12000),
      drop = choose([20, 25, 30]),
      rise = choose(drop === 25 ? [20, 30] : drop === 20 ? [10, 25] : [20, 30]),
      change = (1 - drop / 100) * (1 + rise / 100) - 1,
      percent = Number((change * 100).toFixed(1)),
      answer = `${percent > 0 ? "+" : ""}${percent}%`;
    return qobj(
      id,
      `Цена ${fmt(basePrice)} ₽ сначала упала на ${drop}%, затем выросла на ${rise}%. Как она изменилась относительно исходной?`,
      "Полоса цены: исходная → × (1 − доля снижения) → × (1 + доля роста).",
      answerOptions(answer, [
        `${-drop + rise}%`,
        `0%`,
        `${percent - 5}%`,
        `${percent + 10}%`,
      ]),
      answer,
      `После снижения остаётся ${100 - drop}%. Затем: ${100 - drop}% × ${100 + rise}% = ${formatDecimal((1 - drop / 100) * (1 + rise / 100) * 100)}% от исходной цены. Изменение: ${answer}.`,
      "проценты применены к разным базам",
      {
        numericAnswer: percent / 100,
        visual: "price-flow",
        priceFlow: { drop, rise },
        firstWrongStep:
          "Второе изменение считается уже от сниженной цены, а не от исходной.",
      },
    );
  }
  if (id === "powers") {
    if (tier === 0) {
      const a = choose([2, 3, 4]),
        b = choose([2, 3]),
        answer = a ** 3 + b ** 4;
      return qobj(
        id,
        `${a}³ + ${b}⁴ = ?`,
        "Сначала вычисли степени, затем сложи результаты.",
        numOptions(answer),
        String(answer),
        `Сначала степени: ${a}³ = ${a ** 3}, ${b}⁴ = ${b ** 4}. Затем ${a ** 3} + ${b ** 4} = ${answer}.`,
        "степени раньше сложения",
        {
          firstWrongStep:
            "Первый шаг — вычислить степени; не складывай основания и не возводи сумму в степень.",
        },
      );
    }
    if (tier === 1) {
      const b = choose([3, 4, 6]),
        c = choose([3, 4, 5]),
        quotient = rand(1, 6),
        a = b * c * quotient,
        d = choose([2, 3]);
      const answer = quotient + d ** 3;
      return qobj(
        id,
        `${a} ÷ (${b} × ${c}) + ${d}³ = ?`,
        "Расставь порядок: скобки → деление и степень → сложение.",
        numOptions(answer),
        String(answer),
        `В скобках ${b} × ${c} = ${b * c}; ${a} ÷ ${b * c} = ${a / (b * c)}; ${d}³ = ${d ** 3}. В конце сложи: ${answer}.`,
        "скобки и степени",
        {
          firstWrongStep: `Сначала умножь в скобках (${b} × ${c}), а не складывай с ${d}³.`,
        },
      );
    }
    if (Math.random() < 0.35) {
      return qobj(
        id,
        "3⁻² × 9² = ?",
        "Отрицательная степень означает обратную величину.",
        numOptions(9),
        "9",
        "3⁻² = 1/9, а 9² = 81. Тогда 81/9 = 9.",
        "отрицательная степень",
        { firstWrongStep: "Сначала замени 3⁻² на 1/3², а не на −3²." },
      );
    }
    const base = rand(2, 8),
      answer = base * base;
    return qobj(
      id,
      `(${base}³ − ${base}²) ÷ (${base} − 1) = ?`,
      "Сначала вычисли скобки по отдельности или вынеси общий множитель.",
      numOptions(answer),
      String(answer),
      `В числителе ${base}²(${base} − 1), поэтому после деления на (${base} − 1) остаётся ${base}² = ${answer}.`,
      "сокращение до проверки",
      {
        firstWrongStep: `Вычисли степени и скобки по отдельности; сокращать можно только общий множитель, не слагаемое.`,
      },
    );
  }
  if (id === "algebra") {
    if (tier === 0) {
      const m = rand(2, 8),
        b = rand(-9, 8),
        x = rand(2, 9),
        y = m * x + b,
        answer = String(y),
        sign = b < 0 ? "−" : "+";
      return qobj(
        id,
        `f(x) = ${m}x ${sign} ${Math.abs(b)}. Найди f(${x}).`,
        "Подставь x в формулу и выполни два действия.",
        numOptions(y),
        answer,
        `f(${x}) = ${m} × ${x} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${y}.`,
        "подстановка",
        {
          numericAnswer: y,
          visual: "function-slider",
          functionModel: { m, b, min: -5, max: 10, target: x },
          firstWrongStep: `Сначала подставь x = ${x} вместо переменной, затем умножь и только потом прибавь/вычти.`,
        },
      );
    }
    if (tier === 1) {
      const A = choose([2, 3]),
        B = choose([2, 3, 4]),
        C = rand(2, 9),
        x = rand(3, 18) / 2,
        D = rand(1, A * B - 1),
        E = A * (B * x - C) - D * x;
      const answer = formatDecimal(x);
      return qobj(
        id,
        `${A}(${B}x − ${C}) = ${D}x ${E < 0 ? "−" : "+"} ${formatDecimal(Math.abs(E))}. Найди x.`,
        "Раскрой скобки, собери члены с x в одной части.",
        numOptions(x),
        answer,
        `${A * B}x − ${A * C} = ${D}x ${E < 0 ? "−" : "+"} ${formatDecimal(Math.abs(E))}. Перенеси ${D}x и свободные числа: x = ${answer}.`,
        "перенос членов",
        {
          numericAnswer: x,
          firstWrongStep:
            "Сначала раскрой скобки; затем перенеси все члены с x в одну сторону и числа — в другую.",
        },
      );
    }
    const x1 = rand(-5, 4),
      x2 = x1 + rand(2, 6),
      slope = choose([-3, -2, -1, 1, 2, 3]),
      intercept = rand(-8, 8),
      y1 = slope * x1 + intercept,
      y2 = slope * x2 + intercept,
      x = rand(5, 9),
      answer = slope * x + intercept;
    return qobj(
      id,
      `Прямая проходит через (${x1}; ${y1}) и (${x2}; ${y2}). Чему равна функция при x = ${x}?`,
      "Найди наклон по двум точкам, затем подставь x.",
      numOptions(answer),
      String(answer),
      `Наклон m = (${y2} − ${y1}) / (${x2} − ${x1}) = ${slope}. Свободный член b = ${y1} − ${slope}·${x1} = ${intercept}. Поэтому f(${x}) = ${answer}.`,
      "наклон прямой",
      {
        numericAnswer: answer,
        firstWrongStep:
          "Сначала вычисли наклон по разностям y и x; затем найди свободный член и подставь заданный x.",
      },
    );
  }
  if (id === "logic") {
    if (tier === 0) {
      const common = rand(1, 9),
        A = shuffled([
          common,
          ...shuffled(
            [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== common),
          ).slice(0, 2),
        ]),
        B = shuffled([
          common,
          ...shuffled(
            [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => !A.includes(v)),
          ).slice(0, 2),
        ]),
        answer = `{${common}}`;
      return qobj(
        id,
        `A = {${A.join(", ")}}, B = {${B.join(", ")}}. Найди A ∩ B.`,
        "Пересечение содержит элементы, которые есть в обоих множествах.",
        answerOptions(answer, [
          `{${A[0]}}`,
          `{${B[1]}}`,
          `{${common}, ${A[1]}}`,
        ]),
        answer,
        `Общий элемент — ${common}. Остальные элементы встречаются только в одном из множеств.`,
        "пересечение множеств",
        {
          firstWrongStep:
            "Сначала выпиши элементы A и B; в ответ оставь только элементы, которые встречаются в обоих множествах.",
        },
      );
    }
    if (tier === 1) {
      const A = rand(0, 1),
        B = rand(0, 1),
        forms = [
          { text: "(A OR B) AND NOT A", value: (A || B) && !A },
          { text: "(A AND B) OR NOT A", value: (A && B) || !A },
          { text: "(A OR B) AND NOT B", value: (A || B) && !B },
          { text: "(A AND NOT B) OR B", value: (A && !B) || B },
        ],
        form = choose(forms),
        answer = String(Number(form.value));
      return qobj(
        id,
        `Если A = ${A}, B = ${B}, чему равно ${form.text}?`,
        "Выполни NOT, затем выражения в скобках и оставшуюся связку.",
        [answer, "0", "1"].filter((v, i, a) => a.indexOf(v) === i),
        answer,
        `Подставь A=${A}, B=${B} в ${form.text}. Истинность выражения равна ${answer}.`,
        "логические связки",
        {
          visual: "logic-inputs",
          logicValues: { A, B },
          firstWrongStep:
            "Подставь 0 и 1; сначала вычисли NOT, затем скобки, и только после этого итоговый AND/OR.",
        },
      );
    }
    const truthRows = shuffled(
        Array.from({ length: 8 }, (_, i) => i.toString(2).padStart(3, "0")),
      ),
      correct = truthRows
        .map((bits) => {
          const [A, B, C] = bits.split("").map(Number);
          return Number(Boolean((A || B) && !C));
        })
        .join("");
    return qobj(
      id,
      "Заполни таблицу истинности для (A OR B) AND NOT C. Какой столбец результата верен?",
      `Строки A B C сверху вниз: ${truthRows.join(" · ")}.\nРезультат запиши восемью битами в том же порядке.`,
      bitOptions(correct),
      correct,
      `Истина получается в строках, где A OR B истинно и C равно 0. Результат для указанного порядка: ${correct}; истинных строк — ${correct.split("").filter((bit) => bit === "1").length}.`,
      "таблица истинности",
      {
        visual: "truth-table",
        truthRows,
        firstWrongStep:
          "Для каждой строки сначала найди A OR B, отдельно NOT C; затем соедини их через AND.",
      },
    );
  }
  if (id === "integer-ops") {
    if (tier === 0) {
      const divisor = rand(4, 17),
        quotient = rand(5, 35),
        remainder = rand(0, divisor - 1),
        number = divisor * quotient + remainder,
        answer = `${quotient} и ${remainder}`;
      return qobj(
        id,
        `${number} // ${divisor} = ?   ${number} % ${divisor} = ?`,
        "Строка консоли: // — целая часть частного, % — остаток.",
        answerOptions(answer, [
          `${quotient + 1} и ${remainder}`,
          `${quotient} и ${remainder + 1}`,
          `${remainder} и ${quotient}`,
        ]),
        answer,
        `${number} = ${divisor} × ${quotient} + ${remainder}. Значит // = ${quotient}, остаток = ${remainder}.`,
        "частное и остаток",
        {
          firstWrongStep: `Найди наибольшее целое ${quotient}, для которого ${divisor} × ${quotient} ≤ ${number}; остаток — разность.`,
        },
      );
    }
    if (tier === 1) {
      const a = rand(111, 987),
        b = rand(24, 79),
        answer = (a % 10) + Math.floor(b / 6);
      return qobj(
        id,
        `(${a} % 10) + (${b} // 6) = ?`,
        "Сначала отдельно выполни остаток и целочисленное деление.",
        numOptions(answer),
        String(answer),
        `${a} % 10 = ${a % 10}; ${b} // 6 = ${Math.floor(b / 6)}. Сумма равна ${answer}.`,
        "перепутаны // и %",
        {
          firstWrongStep:
            "Вычисли остаток первого выражения и целую часть частного второго отдельно; только потом складывай.",
        },
      );
    }
    if (Math.random() < 0.5) {
      const number = rand(32, 255),
        answer = number.toString(2);
      return qobj(
        id,
        `Запиши ${number} в двоичной системе.`,
        "Вводи биты слева направо, без индекса ₂.",
        answerOptions(answer, [
          number.toString(2).split("").reverse().join(""),
          (number + 1).toString(2),
          (number - 1).toString(2),
        ]),
        answer,
        `${number} = ${answer}₂. Разложение по степеням двойки даёт исходное число.`,
        "ошибка двоичной записи",
        {
          firstWrongStep:
            "Последовательно вычитай наибольшую подходящую степень 2; запиши биты от старшего разряда.",
        },
      );
    }
    const bits = rand(32, 63).toString(2),
      answer = parseInt(bits, 2);
    return qobj(
      id,
      `Переведи ${bits}₂ в десятичную систему.`,
      "Каждый бит умножь на свою степень двойки.",
      numOptions(answer),
      String(answer),
      `${bits}₂ = ${bits
        .split("")
        .reverse()
        .map((bit, index) => (bit === "1" ? `2^${index}` : null))
        .filter(Boolean)
        .join(" + ")} = ${answer}.`,
      "разряды двоичного числа",
      {
        numericAnswer: answer,
        firstWrongStep:
          "Начинай справа с 2⁰; умножь каждый бит на соответствующую степень двойки.",
      },
    );
  }
  if (id === "grids") return makeGridPuzzle(level);
  if (id === "code-trace") {
    if (tier === 0) {
      const x = rand(2, 9),
        multiplier = rand(2, 5),
        subtract = rand(1, 9),
        answer = x * multiplier - subtract,
        code = `x = ${x}\nx = x * ${multiplier}\nx = x - ${subtract}`;
      return qobj(
        id,
        "Что будет выведено в переменной x?",
        code,
        numOptions(answer),
        String(answer),
        `Трассировка: строка 1 → x=${x}; строка 2 → x=${x}×${multiplier}=${x * multiplier}; строка 3 → x=${x * multiplier}−${subtract}=${answer}.`,
        "неверное обновление переменной",
        {
          firstWrongStep: `После строки 2 значение x уже ${x * multiplier}; затем нужно вычесть ${subtract}.`,
        },
      );
    }
    if (tier === 1) {
      const values = shuffled(Array.from({ length: 8 }, (_, i) => i + 2)).slice(
          0,
          4,
        ),
        evens = values.filter((n) => n % 2 === 0),
        answer = evens.reduce((sum, n) => sum + n, 0),
        code = `s = 0\nfor n in [${values.join(", ")}]:\n    if n % 2 == 0:\n        s = s + n`;
      return qobj(
        id,
        "Какое значение будет у s после цикла?",
        code,
        numOptions(answer),
        String(answer),
        `Трассировка n: ${(() => {
          let total = 0;
          return values
            .map((n) => {
              if (n % 2 === 0) total += n;
              return `${n}→${n % 2 === 0 ? `s=${total}` : "пропуск"}`;
            })
            .join("; ");
        })()}. Чётные числа ${evens.join(", ") || "нет"} дают сумму ${answer}.`,
        "неверная трассировка",
        {
          firstWrongStep:
            "Проверяй n % 2 == 0 на каждом шаге; в сумму входят только чётные значения.",
        },
      );
    }
    const n = rand(3, 9),
      values = Array.from({ length: n }, () => rand(-9, 12)),
      answer = `range(len(a))`,
      code = `for i in range(len(a) - 1):\n    print(a[i])\na = [${values.join(", ")}]`;
    return qobj(
      id,
      "Найди ошибку: цикл пропускает последний элемент списка. Как исправить?",
      code,
      [answer, "range(len(a) + 1)", "range(1, len(a))", "range(len(a) - 2)"],
      answer,
      "Для списка длины n допустимы индексы 0…n−1. Верхняя граница range не включается, поэтому range(len(a)) обработает каждый элемент ровно один раз.",
      "граница цикла",
      {
        firstWrongStep: `При len(a)=${n} выражение range(len(a)−1) заканчивается на индексе ${n - 2}; индекс ${n - 1} пропущен.`,
      },
    );
  }
  if (id === "spatial-memory") {
    const size = tier === 0 ? 4 : tier === 1 ? 5 : 6,
      count = tier === 0 ? 5 : tier === 1 ? 7 : 9,
      sequence = shuffled(
        Array.from({ length: size * size }, (_, i) => i),
      ).slice(0, count),
      target =
        tier === 0
          ? sequence
          : tier === 1
            ? [...sequence].reverse()
            : sequence.map(
                (index) =>
                  Math.floor(index / size) * size + (size - 1 - (index % size)),
              ),
      toLabel = (seq) =>
        seq
          .map((i) => `${Math.floor(i / size) + 1},${(i % size) + 1}`)
          .join(" → "),
      correct = toLabel(target),
      prompt =
        tier === 0
          ? "Запомни клетки по порядку, затем нажми их в той же последовательности."
          : tier === 1
            ? "Запомни клетки, затем нажми их в обратном порядке."
            : "Запомни клетки; после примера нажми их в зеркальном порядке по столбцам.",
      distractor =
        tier === 2 ? `Реши в уме: ${rand(17, 49)} + ${rand(12, 39)}.` : "";
    return qobj(
      id,
      prompt,
      `Сетка ${size}×${size}; после показа нажимай подсвеченные клетки по одной.`,
      [],
      correct,
      `Сетка ${size}×${size}. ${tier === 1 ? "Нажми показанную цепочку с конца к началу." : tier === 2 ? "Зеркально измени столбец каждой клетки и нажми по порядку." : "Нажми клетки в порядке показа."} Правильная цепочка: ${correct}.`,
      "порядок клеток",
      {
        visual: "spatial",
        spatial: { size, sequence, target, interval: 550 },
        distractor: distractor || null,
        maskAfter: size === 6 ? count * 560 + 700 : count * 560 + 300,
        firstWrongStep:
          tier === 1
            ? "Пройди клетки с конца к началу и нажимай каждую только один раз."
            : tier === 2
              ? "Сохрани порядок появления, но замени номер каждого столбца на зеркальный."
              : "Сверь порядок своих касаний с порядком подсветки.",
      },
    );
  }
  if (id === "color-memory") {
    const easy = [
      ["Красный", "+3", "red"],
      ["Синий", "×2", "blue"],
      ["Зелёный", "−4", "green"],
    ];
    if (tier === 0) {
      const start = rand(4, 10),
        actions = shuffled(easy).slice(0, 2),
        sequence = actions.map((action) => action[0]),
        mapping = Object.fromEntries(easy.map(([name, op]) => [name, op]));
      let result = start;
      sequence.forEach((name) => {
        result = applyColorAction(result, mapping[name]);
      });
      const detail = easy
        .map(([name, op, color]) => `${name} ${op}`)
        .join("   ·   ");
      return qobj(
        id,
        `Запомни действия, затем примени: старт ${start}; ${sequence.join(" → ")}. Какой результат?`,
        detail,
        numOptions(result),
        String(result),
        `${start} ${mapping[sequence[0]]} ${sequence[0] === "Синий" ? "→ ×2" : sequence[0] === "Красный" ? "→ +3" : "→ −4"}; затем ${mapping[sequence[1]]}. Итог: ${result}.`,
        "перепутано цветовое действие",
        {
          visual: "color-actions",
          actions: easy.map(([name, op, color]) => ({ name, op, color })),
          maskAfter: 3200,
          firstWrongStep:
            "Сначала восстанови действие каждого цвета; затем применяй их к текущему числу строго в указанном порядке.",
        },
      );
    }
    if (tier === 1) {
      const actions = [
        ["Красный", "+4", "red"],
        ["Синий", "×2", "blue"],
        ["Зелёный", "−3", "green"],
        ["Жёлтый", "÷3", "yellow"],
        ["Фиолетовый", "+5", "purple"],
      ];
      const start = rand(1, 20) * 3;
      const seq = ["Синий", "Зелёный", "Жёлтый", "Красный"];
      let result = start;
      const map = Object.fromEntries(actions.map(([name, op]) => [name, op]));
      for (const name of seq) result = applyColorAction(result, map[name]);
      return qobj(
        id,
        `Запомни соответствия. Старт ${start}; последовательность: ${seq.join(" → ")}. Результат?`,
        actions.map(([name, op]) => `${name} ${op}`).join("   ·   "),
        numOptions(result),
        String(result),
        `Применяй по очереди: ${seq.map((name) => `${name} ${map[name]}`).join(" → ")}. Итоговое число: ${result}.`,
        "порядок действий по цветам",
        {
          visual: "color-actions",
          actions: actions.map(([name, op, color]) => ({ name, op, color })),
          maskAfter: 5000,
          firstWrongStep:
            "После каждого цвета обновляй промежуточный результат; деление на 3 происходит после вычитания зелёного.",
        },
      );
    }
    const start = rand(4, 100),
      actions = [
        ["Красный", "+3", "red"],
        ["Синий", "×2", "blue"],
        ["Зелёный", "−4", "green"],
        ["Жёлтый", "÷2", "yellow"],
        ["Фиолетовый", "+5", "purple"],
        ["Оранжевый", "×3", "orange"],
      ],
      seq = actions.map((item) => item[0]);
    let result = start;
    const map = Object.fromEntries(actions.map(([name, op]) => [name, op]));
    for (const name of seq) result = applyColorAction(result, map[name]);
    const distractor = `Отвлекающий расчёт: ${rand(18, 59)} − ${rand(5, 17)}.`;
    return qobj(
      id,
      `Запомни шесть связей. Старт ${start}; затем каждый цвет по порядку: ${seq.join(" → ")}. После исчезновения карточек реши пример и затем вычисли результат.`,
      "После запоминания реши пример в уме, затем примени цветовые действия.",
      numOptions(result),
      String(result),
      `Последовательно: ${seq.map((name) => `${name} ${map[name]}`).join(" → ")}. После каждого действия используй обновлённое число. Итог: ${result}.`,
      "потеря промежуточного результата",
      {
        visual: "color-actions",
        actions: actions.map(([name, op, color]) => ({ name, op, color })),
        maskAfter: 4800,
        distractor,
        firstWrongStep:
          "Перепроверь промежуточный результат после каждого цвета; особенно деление жёлтого перед прибавлением фиолетового.",
      },
    );
  }
  if (id === "sequence-memory") {
    if (tier === 0 || tier === 1) {
      const length = tier === 0 ? 5 : 7,
        sequence = Array.from({ length }, () => String(rand(0, 9))),
        target = tier === 0 ? sequence : [...sequence].reverse(),
        correct = target.join(""),
        optionSet = new Set([
          correct,
          [...target].reverse().join(""),
          [...target.slice(1), target[0]].join(""),
          [...target]
            .map((digit, i) =>
              i === 0 ? target[1] : i === 1 ? target[0] : digit,
            )
            .join(""),
        ]);
      while (optionSet.size < 4)
        optionSet.add(
          Array.from({ length }, () => String(rand(0, 9))).join(""),
        );
      const options = shuffled([...optionSet].slice(0, 4));
      return qobj(
        id,
        tier === 0
          ? "Запомни ряд цифр и введи его вперёд."
          : "Запомни ряд цифр, затем введи его в обратном порядке.",
        `${sequence.join("   ·   ")}`,
        options,
        correct,
        `Исходный ряд: ${sequence.join(" ")}. ${tier === 0 ? "Сохраняй порядок слева направо." : "Читай справа налево."} Ответ: ${correct}.`,
        "потеря порядка",
        {
          visual: "digits",
          digitSequence: sequence,
          maskAfter: length * 650 + 500,
          firstWrongStep:
            tier === 0
              ? "Сравни введённые цифры с показанным рядом слева направо."
              : "Для обратного ряда начни с последней показанной цифры и иди к первой.",
        },
      );
    }
    let start = 0,
      a = 0,
      b = 0,
      subtract = 0,
      divisor = 2,
      before = 0;
    for (let attempt = 0; attempt < 100; attempt++) {
      start = rand(4, 13);
      a = rand(2, 8);
      b = rand(2, 9);
      subtract = rand(2, 9);
      divisor = choose([2, 3]);
      before = (start + a) * b - subtract;
      if (before % divisor === 0) break;
    }
    const startValue = start,
      answer = before / divisor,
      commands = [`+${a}`, `×${b}`, `−${subtract}`, `÷${divisor}`];
    return qobj(
      id,
      `Начни с ${startValue}. Запомни исчезающие команды и найди конечный результат.`,
      `Сохраняй промежуточный результат после каждой команды.`,
      numOptions(answer),
      String(answer),
      `(${startValue} + ${a}) × ${b} − ${subtract} = ${before}; затем ${before} ÷ ${divisor} = ${answer}.`,
      "обновление промежуточного числа",
      {
        visual: "commands",
        commands,
        maskAfter: 3600,
        firstWrongStep:
          "Сначала выполни команду +, затем умножение; обновляй значение после каждого шага, не применяй все команды к стартовому числу.",
      },
    );
  }
  return makeQuestion("arithmetic", level, step);
}
function pickCategories(list, count) {
  if (!list.length) return [];
  const result = [];
  let deck = [];
  while (result.length < count) {
    if (!deck.length) deck = shuffled(list);
    result.push(deck.pop());
  }
  return result;
}
function uniqueQuestion(id, level, index, seen) {
  let question;
  for (let attempt = 0; attempt < 80; attempt++) {
    question = makeQuestion(id, level, index + attempt);
    const variety =
        question.spatial?.sequence ||
        question.digitSequence ||
        question.actions ||
        question.options ||
        [],
      fingerprint = `${id}|${question.question}|${question.detail || ""}|${JSON.stringify(variety)}`;
    if (!seen.has(fingerprint)) {
      seen.add(fingerprint);
      return question;
    }
  }
  return question;
}
function makeSession(taskId, level) {
  const count = modeConfig[level].count;
  let selectedIds;
  if (taskId === "quick")
    selectedIds = pickCategories(
      categories.map((category) => category.id),
      count,
    );
  else selectedIds = Array(count).fill(taskId);
  const seen = new Set(),
    questions = selectedIds.map((id, index) =>
      uniqueQuestion(id, level, index, seen),
    );
  const session = {
    taskId,
    level,
    questions,
    index: 0,
    correct: 0,
    streak: 0,
    answers: [],
    selected: null,
    answered: false,
  };
  const due = data.reviewQueue.filter(
    (item) =>
      item.dueDate <= dateKey(todayAtMidnight()) &&
      (taskId === "quick" || item.categoryId === taskId),
  );
  if (due.length) {
    const review = due.sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0],
      q = uniqueQuestion(review.categoryId, level, 0, seen);
    q.reviewKey = review.id;
    q.reviewTag = review.tag;
    session.questions[session.questions.length - 1] = q;
  }
  return session;
}

function parseNumericAnswer(value) {
  let s = String(value)
    .trim()
    .replace(/−/g, "-")
    .replace(/,/g, ".")
    .replace(/\s+/g, " ");
  if (!s) return NaN;
  let pct = false;
  if (s.endsWith("%")) {
    pct = true;
    s = s.slice(0, -1).trim();
  }
  const mixed = s.match(/^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  let n;
  if (mixed) {
    const w = Number(mixed[1]),
      d = Number(mixed[3]);
    if (!d) return NaN;
    n = Math.sign(w || 1) * (Math.abs(w) + Number(mixed[2]) / d);
  } else {
    const frac = s.match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
    if (frac) {
      if (!Number(frac[2])) return NaN;
      n = Number(frac[1]) / Number(frac[2]);
    } else n = Number(s);
  }
  return pct ? n / 100 : n;
}
function formatDecimal(value) {
  return String(Number(Number(value).toFixed(4))).replace(".", ",");
}
function isCorrectAnswer(q, value) {
  if (q.numericAnswer !== undefined) {
    const parsed = parseNumericAnswer(value);
    return Number.isFinite(parsed) && Math.abs(parsed - q.numericAnswer) < 1e-8;
  }
  return String(value) === String(q.answer);
}
function clearStimulusTimers() {
  if (stimulusTimer) clearTimeout(stimulusTimer);
  stimulusTimers.forEach(clearTimeout);
  stimulusTimers = [];
}
function releaseMemoryAnswers(delay) {
  stimulusTimers.push(
    setTimeout(() => {
      const grid = document.getElementById("answers-grid"),
        submit = document.getElementById("quiz-submit");
      if (grid) grid.hidden = false;
      if (submit) submit.disabled = false;
    }, delay),
  );
}
function updateSpatialResponse(q, zone, submit) {
  const selected = q.memorySelection || [],
    total = q.spatial.target.length,
    grid = zone.querySelector(".memory-response-grid");
  if (grid)
    grid.querySelectorAll(".memory-response-cell").forEach((cell, index) => {
      const order = selected.indexOf(index);
      cell.classList.toggle("is-selected", order >= 0);
      cell.textContent = order >= 0 ? String(order + 1) : "";
      cell.setAttribute("aria-pressed", order >= 0 ? "true" : "false");
      cell.setAttribute(
        "aria-label",
        `Строка ${Math.floor(index / q.spatial.size) + 1}, столбец ${(index % q.spatial.size) + 1}${order >= 0 ? `, шаг ${order + 1}` : ""}`,
      );
    });
  const count = zone.querySelector(".memory-count");
  if (count) count.textContent = `Выбрано ${selected.length} из ${total}`;
  if (submit) submit.disabled = selected.length !== total;
}
function refreshAnagram(q, zone, submit) {
  const source = zone.querySelector(".anagram-letter-bank"),
    answer = zone.querySelector(".anagram-answer-slots");
  if (!source || !answer) return;
  const picked = q.selectedLetters || [];
  source.querySelectorAll(".anagram-tile").forEach((tile) => {
    const selected = picked.includes(Number(tile.dataset.anagramIndex));
    tile.classList.toggle("is-selected", selected);
    tile.setAttribute("aria-pressed", selected ? "true" : "false");
  });
  answer.replaceChildren();
  for (let position = 0; position < q.anagram.letters.length; position++) {
    const slot = document.createElement("button"),
      index = picked[position];
    slot.type = "button";
    slot.className = `anagram-slot${index === undefined ? " is-empty" : ""}`;
    slot.dataset.anagramSlot = String(position);
    slot.textContent = index === undefined ? "·" : q.anagram.letters[index];
    slot.setAttribute(
      "aria-label",
      index === undefined
        ? `Пустое место ${position + 1}`
        : `Буква ${q.anagram.letters[index]}, место ${position + 1}. Нажми, чтобы убрать.`,
    );
    slot.addEventListener("click", () => {
      if (q.answered || index === undefined) return;
      q.selectedLetters.splice(position, 1);
      refreshAnagram(q, zone, submit);
    });
    slot.addEventListener("dragover", (event) => event.preventDefault());
    slot.addEventListener("drop", (event) => {
      event.preventDefault();
      if (q.answered) return;
      try {
        const data = JSON.parse(event.dataTransfer.getData("text/plain"));
        if (data.type === "letter" && !picked.includes(data.index)) {
          picked.splice(position, 0, data.index);
        } else if (
          data.type === "slot" &&
          data.index !== position &&
          picked[data.index] !== undefined
        ) {
          const [moving] = picked.splice(data.index, 1);
          picked.splice(Math.min(position, picked.length), 0, moving);
        }
        refreshAnagram(q, zone, submit);
      } catch (error) {}
    });
    if (index !== undefined) {
      slot.draggable = true;
      slot.addEventListener("dragstart", (event) =>
        event.dataTransfer.setData(
          "text/plain",
          JSON.stringify({ type: "slot", index: position }),
        ),
      );
    }
    answer.appendChild(slot);
  }
  const count = zone.querySelector(".anagram-count");
  if (count)
    count.textContent = `Собрано ${picked.length} из ${q.anagram.letters.length} букв`;
  if (submit) submit.disabled = picked.length !== q.anagram.letters.length;
}
function renderVisual(q, zone, stimulus, detail) {
  zone.replaceChildren();
  zone.hidden = true;
  stimulus.replaceChildren();
  stimulus.hidden = true;
  if (q.visual === "number-path") {
    zone.hidden = false;
    zone.className = "quiz-visual number-path-view";
    const row = document.createElement("div");
    row.className = "number-path-track";
    const start = document.createElement("div");
    start.className = "number-path-start";
    start.innerHTML = "<small>СТАРТ</small>";
    const number = document.createElement("b");
    number.textContent = String(q.path.start);
    start.appendChild(number);
    row.appendChild(start);
    q.path.steps.forEach((step, index) => {
      const hop = document.createElement("div");
      hop.className = "number-path-hop";
      const action = document.createElement("b");
      action.className = "number-path-action";
      action.textContent = step.label;
      const arrow = document.createElement("span");
      arrow.className = "number-path-arrow";
      arrow.textContent = "→";
      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "text";
      input.autocomplete = "off";
      input.autocapitalize = "off";
      input.spellcheck = false;
      input.placeholder = "?";
      input.dataset.pathStep = String(index);
      input.setAttribute(
        "aria-label",
        `Промежуточный результат после ${step.label}`,
      );
      hop.append(action, arrow, input);
      row.appendChild(hop);
    });
    const help = document.createElement("p");
    help.className = "number-path-help";
    help.textContent = "Введи число после каждого действия.";
    zone.append(row, help);
    return;
  }
  if (q.visual === "word-transform") {
    zone.hidden = false;
    zone.className = "quiz-visual word-transform-view";
    const start = document.createElement("div");
    start.className = "word-start";
    start.innerHTML = "<small>СТАРТ</small>";
    const word = document.createElement("b");
    word.textContent = q.wordFlow.start;
    start.appendChild(word);
    const sequence = document.createElement("div");
    sequence.className = "word-operation-sequence";
    q.wordFlow.ops.forEach(([sign, part], index) => {
      const item = document.createElement("div");
      item.className = "word-operation";
      const op = document.createElement("span");
      op.className = sign === "+" ? "word-op-add" : "word-op-remove";
      op.textContent = sign;
      const piece = document.createElement("b");
      piece.textContent = part;
      const order = document.createElement("small");
      order.textContent = String(index + 1);
      item.append(op, piece, order);
      sequence.appendChild(item);
    });
    const rule = document.createElement("p");
    rule.className = "word-rule";
    rule.textContent = "Минус удаляет точную часть; плюс добавляет её в конец.";
    zone.append(start, sequence, rule);
    return;
  }
  if (q.visual === "anagram-meaning") {
    zone.hidden = false;
    zone.className = "quiz-visual anagram-meaning-view";
    const label = document.createElement("small");
    label.textContent = "СОБРАННОЕ СЛОВО";
    const word = document.createElement("b");
    word.className = "anagram-solved-word";
    word.textContent = q.meaningCheckWord;
    zone.append(label, word);
    return;
  }
  if (q.visual === "anagram") {
    zone.hidden = false;
    zone.className = "quiz-visual anagram-builder";
    q.selectedLetters = [];
    const label = document.createElement("p");
    label.className = "anagram-hint";
    label.textContent = `Подсказка: ${q.anagram.hint}`;
    const slots = document.createElement("div");
    slots.className = "anagram-answer-slots";
    const bank = document.createElement("div");
    bank.className = "anagram-letter-bank";
    q.anagram.letters.forEach((letter, index) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "anagram-tile";
      tile.textContent = letter;
      tile.dataset.anagramIndex = String(index);
      tile.draggable = true;
      tile.setAttribute("aria-label", `Буква ${letter}, плитка ${index + 1}`);
      tile.setAttribute("aria-pressed", "false");
      tile.addEventListener("dragstart", (event) =>
        event.dataTransfer.setData(
          "text/plain",
          JSON.stringify({ type: "letter", index }),
        ),
      );
      bank.appendChild(tile);
    });
    const count = document.createElement("small");
    count.className = "anagram-count";
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "anagram-reset";
    reset.dataset.anagramReset = "true";
    reset.textContent = "Сбросить";
    reset.setAttribute("aria-label", "Сбросить собранные буквы");
    zone.append(label, slots, bank, count, reset);
    refreshAnagram(q, zone, document.getElementById("quiz-submit"));
    return;
  }
  if (q.visual === "fraction") {
    zone.hidden = false;
    const label = document.createElement("p");
    label.textContent = "Числовая прямая · полосы дробей";
    zone.appendChild(label);
    const line = document.createElement("div");
    line.className = "fraction-line";
    line.innerHTML = "<i></i><b>0</b><b>1</b><b>2</b>";
    zone.appendChild(line);
    (q.fractions || []).forEach((f, i) => {
      const wrap = document.createElement("div");
      wrap.className = "fraction-bar-row";
      const cap = document.createElement("span");
      cap.textContent = `${i + 1}: ${f.numerator}/${f.denominator}`;
      const bar = document.createElement("div");
      bar.className = "fraction-bar";
      for (let j = 0; j < f.denominator; j++) {
        const seg = document.createElement("i");
        if (j < f.numerator) seg.classList.add("filled");
        bar.appendChild(seg);
      }
      wrap.append(cap, bar);
      zone.appendChild(wrap);
    });
    return;
  }
  if (q.visual === "decimal-line") {
    zone.hidden = false;
    const p = document.createElement("p");
    p.textContent = "Масштаб чисел";
    const values = document.createElement("div");
    values.className = "decimal-values";
    q.decimals.forEach((v, i) => {
      const item = document.createElement("span"),
        small = document.createElement("small"),
        bold = document.createElement("b");
      small.textContent = i ? "делитель" : "делимое";
      bold.textContent = formatDecimal(v);
      item.append(small, bold);
      values.appendChild(item);
    });
    zone.append(p, values);
    return;
  }
  if (q.visual === "price-flow") {
    zone.hidden = false;
    const flow = document.createElement("div");
    flow.className = "price-flow";
    [
      ["Исходная цена", "100%"],
      ["Снижение", `−${q.priceFlow.drop}%`],
      ["Рост", `+${q.priceFlow.rise}%`],
    ].forEach(([l, v], i) => {
      const step = document.createElement("div");
      step.className = "price-flow-step";
      const s = document.createElement("small"),
        b = document.createElement("b");
      s.textContent = l;
      b.textContent = v;
      step.append(s, b);
      flow.appendChild(step);
      if (i < 2) {
        const arrow = document.createElement("span");
        arrow.className = "price-flow-arrow";
        arrow.textContent = "→";
        flow.appendChild(arrow);
      }
    });
    zone.appendChild(flow);
    return;
  }
  if (q.visual === "logic-inputs") {
    zone.hidden = false;
    const label = document.createElement("p");
    label.textContent = "Входные переключатели";
    const box = document.createElement("div");
    box.className = "logic-switches";
    ["A", "B"].forEach((k) => {
      const item = document.createElement("span");
      item.className = "logic-switch";
      item.innerHTML = `<b>${k}</b><strong>${q.logicValues[k]}</strong>`;
      box.appendChild(item);
    });
    zone.append(label, box);
    return;
  }
  if (q.visual === "cross-equations") {
    zone.hidden = false;
    const label = document.createElement("p");
    label.textContent = "Связанные уравнения";
    const box = document.createElement("div");
    box.className = "cross-equation-grid";
    [
      `A + B = ${q.crossEquations.s1}`,
      `B + C = ${q.crossEquations.s2}`,
      `A + C = ${q.crossEquations.s3}`,
    ].forEach((v) => {
      const e = document.createElement("span");
      e.textContent = v;
      box.appendChild(e);
    });
    zone.append(label, box);
    return;
  }
  if (q.visual === "function-slider") {
    zone.hidden = false;
    const label = document.createElement("p"),
      slider = document.createElement("input"),
      output = document.createElement("output");
    label.textContent = "Двигай x и наблюдай y";
    slider.type = "range";
    slider.min = q.functionModel.min;
    slider.max = q.functionModel.max;
    slider.value = q.functionModel.target;
    slider.className = "function-slider";
    const update = () =>
      (output.textContent = `x = ${slider.value} → y = ${formatDecimal(q.functionModel.m * Number(slider.value) + q.functionModel.b)}`);
    slider.addEventListener("input", update);
    zone.append(label, slider, output);
    update();
    return;
  }
  if (q.visual === "truth-table") {
    zone.hidden = false;
    const table = document.createElement("table"),
      head = document.createElement("tr");
    table.className = "truth-table";
    ["A", "B", "C", "Результат"].forEach((x) => {
      const th = document.createElement("th");
      th.textContent = x;
      head.appendChild(th);
    });
    table.appendChild(head);
    (
      q.truthRows ||
      Array.from({ length: 8 }, (_, i) => i.toString(2).padStart(3, "0"))
    ).forEach((bits) => {
      const [A, B, C] = bits.split("").map(Number),
        result = Number(Boolean((A || B) && !C)),
        row = document.createElement("tr");
      [...bits, result].forEach((v) => {
        const td = document.createElement("td");
        td.textContent = v;
        row.appendChild(td);
      });
      table.appendChild(row);
    });
    zone.appendChild(table);
    return;
  }
  if (q.visual === "spatial") {
    detail.hidden = true;
    zone.hidden = true;
    zone.className = "quiz-visual spatial-response";
    q.memorySelection = [];
    const heading = document.createElement("p");
    heading.className = "memory-response-heading";
    heading.textContent = "Теперь нажимай клетки по порядку";
    const grid = document.createElement("div");
    grid.className = "memory-response-grid";
    grid.style.setProperty("--grid-size", q.spatial.size);
    for (let index = 0; index < q.spatial.size * q.spatial.size; index++) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "memory-response-cell";
      cell.dataset.memoryIndex = String(index);
      cell.setAttribute("aria-pressed", "false");
      grid.appendChild(cell);
    }
    const controls = document.createElement("div");
    controls.className = "memory-response-controls";
    const count = document.createElement("span");
    count.className = "memory-count";
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "memory-reset";
    reset.textContent = "Сбросить";
    reset.setAttribute("aria-label", "Сбросить последовательность клеток");
    controls.append(count, reset);
    zone.append(heading, grid, controls);
    stimulus.hidden = false;
    stimulus.className = "quiz-stimulus spatial-stimulus";
    const showGrid = () => {
      stimulus.hidden = true;
      zone.hidden = false;
      updateSpatialResponse(q, zone, document.getElementById("quiz-submit"));
    };
    const preview = document.createElement("div");
    preview.className = "memory-grid";
    preview.style.setProperty("--grid-size", q.spatial.size);
    const cells = [];
    for (let i = 0; i < q.spatial.size * q.spatial.size; i++) {
      const cell = document.createElement("i");
      cell.className = "memory-cell";
      preview.appendChild(cell);
      cells.push(cell);
    }
    stimulus.appendChild(preview);
    const interval = q.spatial.interval || 550;
    q.spatial.sequence.forEach((index, step) => {
      stimulusTimers.push(
        setTimeout(() => {
          cells.forEach((c) => c.classList.remove("lit"));
          cells[index]?.classList.add("lit");
        }, step * interval),
      );
      stimulusTimers.push(
        setTimeout(
          () => cells[index]?.classList.remove("lit"),
          step * interval + Math.round(interval * 0.68),
        ),
      );
    });
    const pause = q.maskAfter || q.spatial.sequence.length * interval + 250;
    if (q.distractor) {
      stimulusTimers.push(
        setTimeout(() => {
          stimulus.replaceChildren();
          stimulus.className = "quiz-stimulus distractor-stimulus";
          stimulus.textContent = q.distractor;
        }, pause),
      );
      stimulusTimer = setTimeout(showGrid, pause + 1700);
    } else stimulusTimer = setTimeout(showGrid, pause + 50);
    return;
  }
  if (q.visual === "color-actions") {
    detail.hidden = true;
    stimulus.hidden = false;
    stimulus.className = "quiz-stimulus action-cards";
    q.actions.forEach((a) => {
      const card = document.createElement("div");
      card.className = "action-card";
      const dot = document.createElement("i");
      dot.className = `action-dot color-${a.color}`;
      const name = document.createElement("b"),
        op = document.createElement("strong");
      name.textContent = a.name;
      op.textContent = a.op;
      card.append(dot, name, op);
      stimulus.appendChild(card);
    });
    if (q.distractor) {
      const pause = q.maskAfter || 4500;
      stimulusTimers.push(
        setTimeout(() => {
          stimulus.replaceChildren();
          stimulus.className = "quiz-stimulus distractor-stimulus";
          stimulus.textContent = q.distractor;
        }, pause),
      );
      stimulusTimer = setTimeout(() => (stimulus.hidden = true), pause + 1500);
      releaseMemoryAnswers(pause + 1550);
    } else {
      const pause = q.maskAfter || 3500;
      stimulusTimer = setTimeout(() => (stimulus.hidden = true), pause);
      releaseMemoryAnswers(pause + 50);
    }
    return;
  }
  if (q.visual === "digits" || q.visual === "commands") {
    detail.hidden = true;
    stimulus.hidden = false;
    stimulus.className = "quiz-stimulus digit-stimulus";
    const row = document.createElement("div");
    row.className = "digit-sequence-display";
    stimulus.appendChild(row);
    const values = q.visual === "digits" ? q.digitSequence : q.commands,
      interval = q.visual === "digits" ? 620 : 760;
    values.forEach((v, i) =>
      stimulusTimers.push(
        setTimeout(() => (row.textContent = v), i * interval),
      ),
    );
    const pause = q.maskAfter || values.length * interval + 350;
    stimulusTimer = setTimeout(() => (stimulus.hidden = true), pause);
    releaseMemoryAnswers(pause + 50);
    return;
  }
}
let activeSession = null,
  selectedTaskId = "quick",
  modeOrigin = "tasks",
  quizOrigin = "mode",
  stimulusTimer = null,
  stimulusTimers = [];
function openMode(taskId, origin) {
  selectedTaskId = taskId;
  modeOrigin = origin;
  const quick = taskId === "quick",
    c = quick ? null : categoryById(taskId);
  document.getElementById("mode-kicker").textContent = quick
    ? "СМЕШАННЫЙ РЕЖИМ"
    : c.group === "core"
      ? "ЧИСЛА, ЛОГИКА И КОД"
      : "ПАМЯТЬ И ПОСЛЕДОВАТЕЛЬНОСТИ";
  document.getElementById("mode-title").textContent = quick
    ? "Быстрые задания"
    : c.name;
  document.getElementById("mode-description").textContent = quick
    ? "Короткая сессия со случайными заданиями из разных направлений."
    : c.description;
  document.getElementById("mode-skill").textContent = quick
    ? ""
    : `Навык: ${c.skill}.`;
  const mix = document.getElementById("mode-mix");
  mix.hidden = !quick;
  mix.textContent = quick
    ? "Короткая практика отдельных навыков без обещаний дальнего переноса."
    : "";
  navigate("mode");
}
function renderQuestion() {
  clearStimulusTimers();
  const s = activeSession,
    q = s.questions[s.index],
    c = categoryById(q.categoryId);
  document.getElementById("quiz-counter").textContent =
    `Задание ${s.index + 1} из ${s.questions.length}`;
  document.getElementById("quiz-progress-fill").style.width =
    `${Math.round((s.index / s.questions.length) * 100)}%`;
  document.getElementById("quiz-streak-value").textContent =
    `${s.streak} подряд`;
  document.getElementById("quiz-category").textContent = c.short.toUpperCase();
  document.getElementById("quiz-question").textContent = q.question;
  const detail = document.getElementById("quiz-detail");
  detail.textContent = q.detail || "";
  detail.hidden = !q.detail;
  detail.classList.toggle("code-snippet", q.categoryId === "code-trace");
  const zone = document.getElementById("quiz-visual"),
    stimulus = document.getElementById("quiz-stimulus");
  renderVisual(q, zone, stimulus, detail);
  const wrap = document.getElementById("numeric-answer-wrap"),
    input = document.getElementById("numeric-answer");
  wrap.hidden = !q.inputMode;
  input.disabled = false;
  input.value = "";
  input.inputMode = q.visual === "fraction" ? "text" : "decimal";
  const grid = document.getElementById("answers-grid"),
    submit = document.getElementById("quiz-submit"),
    timedRecall = ["color-actions", "digits", "commands"].includes(q.visual),
    interactive = ["spatial", "number-path", "anagram"].includes(q.visual);
  grid.replaceChildren();
  grid.hidden = Boolean(q.inputMode || timedRecall || interactive);
  submit.disabled =
    timedRecall || q.visual === "spatial" || q.visual === "anagram";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-answer";
    if (String(option).includes("\n") || String(option).length > 44)
      btn.classList.add("quiz-answer-compact");
    btn.textContent = option;
    btn.dataset.answer = String(index);
    grid.appendChild(btn);
  });
  if (q.visual === "spatial") updateSpatialResponse(q, zone, submit);
  if (q.visual === "anagram") refreshAnagram(q, zone, submit);
  const feedback = document.getElementById("quiz-feedback");
  feedback.textContent = "";
  feedback.className = "quiz-feedback";
  s.selected = null;
  s.answered = false;
  submit.textContent = "Ответить";
}
function showFeedback(correct, q) {
  const node = document.getElementById("quiz-feedback");
  node.className = `quiz-feedback ${correct ? "is-correct" : "is-wrong"}`;
  node.replaceChildren();
  const heading = document.createElement("b"),
    body = document.createElement("span");
  heading.textContent = correct ? "ВЕРНО" : "НЕВЕРНО";
  body.textContent = correct
    ? q.explanation
    : `Правильный ответ: ${q.answer}. ${q.userFirstWrongStep || q.firstWrongStep || q.explanation} ${q.explanation}`;
  node.append(heading, body);
  if (!correct) {
    const tag = document.createElement("small");
    tag.textContent = `На заметку: ${q.tag}`;
    node.appendChild(tag);
  }
}
function processAnswer() {
  const s = activeSession;
  if (!s) return;
  const q = s.questions[s.index];
  if (!s.answered) {
    let response = "",
      correct = false;
    const feedback = document.getElementById("quiz-feedback");
    if (q.visual === "number-path") {
      const fields = [...document.querySelectorAll("[data-path-step]")];
      if (
        fields.length !== q.pathResults.length ||
        fields.some((field) => !field.value.trim())
      ) {
        feedback.textContent = `Заполни каждый круг: ${fields.filter((field) => field.value.trim()).length} из ${q.pathResults.length}.`;
        feedback.className = "quiz-feedback is-hint";
        return;
      }
      const values = fields.map((field) => parseNumericAnswer(field.value)),
        first = values.findIndex(
          (value, index) =>
            !Number.isFinite(value) ||
            Math.abs(value - q.pathResults[index]) > 1e-8,
        );
      correct = first < 0;
      response = JSON.stringify(values);
      if (!correct) {
        const shown = fields[first].value.trim(),
          expected = q.pathResults[first],
          action = q.path.steps[first].label;
        q.userFirstWrongStep = `Первое расхождение на шаге ${first + 1}: после действия ${action} должно быть ${expected}, а введено «${shown}». Пересчитай этот шаг и продолжай от правильного промежуточного числа.`;
      }
    } else if (q.visual === "spatial") {
      const selected = q.memorySelection || [],
        target = q.spatial.target;
      if (selected.length !== target.length) {
        feedback.textContent = `Нажми ${target.length} клетки по порядку (${selected.length} из ${target.length}).`;
        feedback.className = "quiz-feedback is-hint";
        return;
      }
      const first = selected.findIndex(
        (value, index) => value !== target[index],
      );
      correct = first < 0;
      response = selected.join(",");
      if (!correct) {
        const label = (index) =>
          `строка ${Math.floor(index / q.spatial.size) + 1}, столбец ${(index % q.spatial.size) + 1}`;
        q.userFirstWrongStep = `Первое расхождение на шаге ${first + 1}: нажата ${label(selected[first])}, а нужно было нажать ${label(target[first])}.`;
      }
    } else if (q.visual === "anagram") {
      const selected = q.selectedLetters || [];
      if (selected.length !== q.anagram.letters.length) {
        feedback.textContent = `Собери все буквы: ${selected.length} из ${q.anagram.letters.length}.`;
        feedback.className = "quiz-feedback is-hint";
        return;
      }
      response = selected.map((index) => q.anagram.letters[index]).join("");
      correct =
        response.toLocaleUpperCase("ru-RU") ===
        String(q.answer).toLocaleUpperCase("ru-RU");
    } else {
      const input = q.inputMode
        ? document.getElementById("numeric-answer")
        : null;
      response = input
        ? input.value.trim()
        : s.selected === null
          ? ""
          : q.options[s.selected];
      if (!response) {
        feedback.textContent = q.inputMode
          ? "Введи ответ"
          : "Сначала выбери ответ";
        feedback.className = "quiz-feedback is-hint";
        return;
      }
      correct = isCorrectAnswer(q, response);
    }
    if (q.visual === "anagram" && correct && q.meaningCheck) {
      const check = q.meaningCheck;
      q.meaningCheckWord = check.word;
      q.visual = "anagram-meaning";
      q.question = `Что означает слово «${check.word.toLocaleLowerCase("ru-RU")}»?`;
      q.detail = "Выбери точное значение слова.";
      q.options = check.options;
      q.answer = check.meaning;
      q.explanation = `«${check.word.toLocaleLowerCase("ru-RU")}» — ${check.meaning.toLocaleLowerCase("ru-RU")} Пример: «${check.sentence}»`;
      q.firstWrongStep =
        "Сопоставь значение с подсказкой и проверь, подходит ли слово к примеру.";
      q.meaningCheck = null;
      renderQuestion();
      feedback.textContent = "Слово собрано. Теперь выбери его значение.";
      feedback.className = "quiz-feedback is-hint";
      return;
    }
    s.answered = true;
    if (correct) {
      s.correct++;
      s.streak++;
    } else s.streak = 0;
    s.answers.push({
      categoryId: q.categoryId,
      correct,
      tag: q.tag,
      reviewKey: q.reviewKey || null,
    });
    document.querySelectorAll(".quiz-answer").forEach((button, index) => {
      button.disabled = true;
      if (String(q.options[index]) === String(q.answer))
        button.classList.add("answer-correct");
      if (index === s.selected && !correct)
        button.classList.add("answer-wrong");
    });
    document
      .querySelectorAll(
        "[data-path-step],.anagram-tile,.anagram-slot,.anagram-reset,.memory-reset,.memory-response-cell",
      )
      .forEach((element) => {
        element.disabled = true;
      });
    if (q.visual === "number-path") {
      document
        .querySelectorAll("[data-path-step]")
        .forEach((field, index) =>
          field.classList.add(
            Math.abs(parseNumericAnswer(field.value) - q.pathResults[index]) <
              1e-8
              ? "path-correct"
              : "path-wrong",
          ),
        );
    }
    if (q.visual === "spatial") {
      const target = q.spatial.target,
        selected = q.memorySelection || [];
      document
        .querySelectorAll(".memory-response-cell")
        .forEach((cell, index) => {
          const pos = selected.indexOf(index),
            expected = target.indexOf(index);
          if (pos >= 0 && pos < target.length && selected[pos] === target[pos])
            cell.classList.add("path-correct");
          else if (pos >= 0) cell.classList.add("path-wrong");
          else if (expected >= 0) cell.classList.add("path-expected");
        });
    }
    if (q.visual === "anagram")
      document
        .querySelectorAll(".anagram-tile")
        .forEach((tile) =>
          tile.classList.toggle(
            "path-correct",
            q.anagram.letters[Number(tile.dataset.anagramIndex)] ===
              String(q.answer)[
                (q.selectedLetters || []).indexOf(
                  Number(tile.dataset.anagramIndex),
                )
              ],
          ),
        );
    const numeric = document.getElementById("numeric-answer");
    if (numeric) numeric.disabled = true;
    showFeedback(correct, q);
    document.getElementById("quiz-streak-value").textContent =
      `${s.streak} подряд`;
    document.getElementById("quiz-progress-fill").style.width =
      `${Math.round(((s.index + 1) / s.questions.length) * 100)}%`;
    document.getElementById("quiz-submit").textContent =
      s.index === s.questions.length - 1 ? "Завершить" : "Далее";
    return;
  }
  if (s.index < s.questions.length - 1) {
    s.index++;
    renderQuestion();
  } else finishSession();
}
function scheduleReview(ans) {
  if (ans.reviewKey) {
    const item = data.reviewQueue.find((x) => x.id === ans.reviewKey);
    if (item) {
      if (ans.correct) {
        if (item.stage >= 2)
          data.reviewQueue = data.reviewQueue.filter((x) => x.id !== item.id);
        else {
          item.stage++;
          item.dueDate = plusDays(
            dateKey(todayAtMidnight()),
            item.stage === 1 ? 3 : 7,
          );
        }
      } else {
        item.stage = 0;
        item.dueDate = plusDays(dateKey(todayAtMidnight()), 1);
      }
    }
    return;
  }
  if (ans.correct) return;
  const key = `${ans.categoryId}:${ans.tag}`;
  data.errorCounts[key] = (data.errorCounts[key] || 0) + 1;
  if (
    data.errorCounts[key] >= 2 &&
    !data.reviewQueue.some((x) => x.errorKey === key)
  )
    data.reviewQueue.push({
      id: `${key}:${Date.now()}`,
      errorKey: key,
      categoryId: ans.categoryId,
      tag: ans.tag,
      stage: 0,
      dueDate: plusDays(dateKey(todayAtMidnight()), 1),
    });
}
function finishSession() {
  const s = activeSession,
    day = dateKey(todayAtMidnight()),
    month = monthKey(todayAtMidnight()),
    pct = Math.round((s.correct / s.questions.length) * 100),
    prev = plusDays(day, -1),
    old = data.activity[day],
    stats =
      old && typeof old === "object"
        ? { solved: int0(old.solved), attempted: int0(old.attempted) }
        : { solved: 0, attempted: 0 };
  if (data.monthKey !== month) {
    data.monthKey = month;
    data.monthSolved = 0;
  }
  s.answers.forEach((a) => {
    data.totalAnswered++;
    const entry =
      data.byCategory[a.categoryId] ||
      (data.byCategory[a.categoryId] = { solved: 0, attempted: 0 });
    entry.attempted++;
    if (a.correct) {
      data.totalSolved++;
      data.totalCorrect++;
      data.monthSolved++;
      entry.solved++;
    }
    scheduleReview(a);
  });
  if (stats.attempted === 0)
    data.streakDays = data.activity[prev] ? int0(data.streakDays) + 1 : 1;
  stats.solved += s.correct;
  stats.attempted += s.answers.length;
  const previousTests =
    old && typeof old === "object"
      ? old.testsCompleted === undefined
        ? int0(old.attempted) > 0
          ? 1
          : 0
        : int0(old.testsCompleted)
      : 0;
  const testsCompleted = previousTests + 1;
  const perfectTestCompleted =
    Boolean(old?.perfectTestCompleted) || pct === 100;
  const level = perfectTestCompleted || testsCompleted >= 2 ? 2 : 1;
  data.activity[day] = {
    ...stats,
    testsCompleted,
    perfectTestCompleted,
    level,
  };
  saveState();
  renderTotals();
  renderTaskCards();
  renderAccuracyList();
  renderCalendars();
  document.getElementById("result-title").textContent =
    pct === 100
      ? "Отличная работа"
      : pct >= 50
        ? "Хорошая тренировка"
        : "Сессия завершена";
  document.getElementById("result-sub").textContent =
    `${modeConfig[s.level].label} · ${s.questions.length} заданий`;
  document.getElementById("result-correct").textContent =
    `${s.correct} из ${s.questions.length}`;
  document.getElementById("result-accuracy").textContent = `${pct}%`;
  document.getElementById("result-total").textContent = String(
    data.totalSolved,
  );
  navigate("result");
}
function navigate(name) {
  document
    .querySelectorAll(".screen")
    .forEach((el) => el.classList.toggle("active", el.id === `screen-${name}`));
  document.querySelector(".tabbar").style.display = [
    "mode",
    "quiz",
    "result",
  ].includes(name)
    ? "none"
    : "grid";
  document.querySelectorAll(".tabbar .tab").forEach((btn) => {
    const on = btn.dataset.tab === name;
    btn.classList.toggle("active", on);
    if (on) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
}
function startSession(level) {
  activeSession = makeSession(selectedTaskId, level);
  quizOrigin = "mode";
  renderQuestion();
  navigate("quiz");
}
function exportStatisticsPng() {
  const width = 1200,
    pad = 62,
    days = calendarRange(),
    mistakes = Object.entries(data.errorCounts || {})
      .filter(([, n]) => int0(n))
      .sort((a, b) => b[1] - a[1]),
    height =
      2210 + Math.max(0, categories.length - 10) * 82 + mistakes.length * 46,
    canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    setDownloadNote("PNG не поддерживается в этом браузере.");
    return;
  }
  const round = (x, y, w, h, r, color, stroke) => {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else {
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
    ctx.fillStyle = color;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };
  const txt = (
    v,
    x,
    y,
    size = 20,
    color = "#f2f3f4",
    weight = 500,
    align = "left",
  ) => {
    ctx.font = `${weight} ${size}px -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(String(v), x, y);
  };
  ctx.fillStyle = "#08090b";
  ctx.fillRect(0, 0, width, height);
  round(32, 32, width - 64, height - 64, 32, "#131518", "#2b2e32");
  txt("WORKBRAIN", pad, 110, 18, "#a0a5ab", 650);
  txt("Твоя статистика", pad, 168, 46, "#f2f3f4", 700);
  txt(
    `На ${todayAtMidnight().toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}`,
    pad,
    205,
    17,
    "#a0a5ab",
  );
  const items = [
      ["РЕШЕНО", int0(data.totalSolved), "верных ответов"],
      [
        "ТОЧНОСТЬ",
        `${allAccuracy()}%`,
        `${int0(data.totalCorrect)} из ${int0(data.totalAnswered)} попыток`,
      ],
      ["СЕРИЯ", `${int0(data.streakDays)} дней`, "подряд"],
    ],
    w = (width - 2 * pad - 28) / 3;
  items.forEach((v, i) => {
    const x = pad + i * (w + 14);
    round(x, 235, w, 145, 18, "#191c20", "#2b2e32");
    txt(v[0], x + 18, 269, 13, "#a0a5ab", 650);
    txt(v[1], x + 18, 324, 36);
    txt(v[2], x + 18, 355, 14, "#a0a5ab");
  });
  const good = days.filter((d) => d.level >= 2).length,
    okay = days.filter((d) => d.level === 1).length,
    blank = days.filter((d) => !d.future && d.level === 0).length,
    goal = goalTarget(),
    goalPct = Math.min(100, Math.round((data.totalSolved / goal) * 100));
  txt(`За месяц: ${int0(data.monthSolved)} решено`, pad, 420, 16, "#d4d6d8");
  txt(
    `Цель: ${int0(data.totalSolved)} / ${goal} · ${goalPct}%`,
    width - pad,
    420,
    16,
    "#d4d6d8",
    550,
    "right",
  );
  txt(`Ритм занятий · цикл ${days.cycleNumber}`, pad, 478, 24);
  txt(
    `${good} отлично · ${okay} неплохо · ${blank} без отметки · день ${days.dayNumber}/75`,
    width - pad,
    478,
    14,
    "#a0a5ab",
    450,
    "right",
  );
  const size = 52,
    gap = 14,
    gx = (width - (size * 15 + gap * 14)) / 2,
    gy = 510;
  days.forEach((d, i) => {
    const x = gx + (i % 15) * (size + gap),
      y = gy + Math.floor(i / 15) * (size + gap);
    round(
      x,
      y,
      size,
      size,
      9,
      d.level >= 2 ? "#fff" : d.level === 1 ? "#b8bbc0" : "#292c30",
      d.today ? "#fff" : null,
    );
    if (d.today) {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x + 1, y + 1, size - 2, size - 2, 8);
      else ctx.strokeRect(x + 1, y + 1, size - 2, size - 2);
      ctx.stroke();
    }
  });
  let y = gy + 5 * (size + gap) + 15;
  txt(
    `${days[0].day.toLocaleDateString("ru-RU", { day: "numeric", month: "short" })} — ${days[74].day.toLocaleDateString("ru-RU", { day: "numeric", month: "short" })}`,
    pad,
    y,
    14,
    "#a0a5ab",
  );
  y += 56;
  txt("Навыки по направлениям", pad, y, 24);
  y += 33;
  categories.forEach((c, i) => {
    const stat = catData(c),
      acc = stat.attempted
        ? Math.round((stat.solved / stat.attempted) * 100)
        : 0;
    round(pad, y, width - pad * 2, 72, 12, i % 2 ? "#15181b" : "#171a1d");
    txt(c.name, pad + 16, y + 27, 17, "#f2f3f4", 550);
    txt(
      `${int0(stat.solved)} / ${int0(stat.attempted)} решено`,
      pad + 16,
      y + 52,
      13,
      "#a0a5ab",
    );
    round(700, y + 31, 280, 8, 4, "#303338");
    if (acc) round(700, y + 31, (280 * acc) / 100, 8, 4, "#d4d6d8");
    txt(`${acc}%`, width - pad - 18, y + 44, 18, "#f2f3f4", 650, "right");
    y += 80;
  });
  y += 12;
  txt("Ошибки и повторы", pad, y, 23);
  txt(
    `${(data.reviewQueue || []).length} повторов в очереди`,
    width - pad,
    y,
    14,
    "#a0a5ab",
    450,
    "right",
  );
  y += 36;
  if (mistakes.length) {
    mistakes.forEach(([key, count]) => {
      const split = key.indexOf(":"),
        c = categoryById(key.slice(0, split)),
        label = `${c.name} · ${key.slice(split + 1)}`;
      txt(label, pad, y, 14, "#bdc1c5");
      txt(`${count}×`, width - pad, y, 14, "#f2f3f4", 600, "right");
      y += 46;
    });
  } else {
    txt("Пока нет повторяющихся ошибок.", pad, y, 14, "#a0a5ab");
    y += 28;
  }
  const footer = height - 75;
  ctx.strokeStyle = "#2b2e32";
  ctx.beginPath();
  ctx.moveTo(pad, footer - 25);
  ctx.lineTo(width - pad, footer - 25);
  ctx.stroke();
  txt(
    `${int0(data.totalAnswered)} попыток · ${categories.length} направлений`,
    pad,
    footer,
    14,
    "#747a81",
  );
  const download = (url) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = `workbrain-statistika-${dateKey(todayAtMidnight())}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (url.startsWith("blob:"))
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    setDownloadNote("Карточка статистики сохранена в PNG.");
  };
  if (canvas.toBlob)
    canvas.toBlob(
      (blob) =>
        blob
          ? download(URL.createObjectURL(blob))
          : setDownloadNote("Не удалось подготовить PNG."),
      "image/png",
    );
  else download(canvas.toDataURL("image/png"));
}
function setDownloadNote(message) {
  const el = document.getElementById("download-note");
  if (el) el.textContent = message;
}
function shuffledInitial() {
  renderCalendars();
  renderTaskCards();
  renderAccuracyList();
  renderTotals();
}
shuffledInitial();

document.addEventListener("click", (event) => {
  const memoryCell = event.target.closest(".memory-response-cell");
  if (memoryCell && activeSession && !activeSession.answered) {
    const q = activeSession.questions[activeSession.index];
    if (q.visual === "spatial" && !memoryCell.disabled) {
      if (q.memorySelection.length < q.spatial.target.length) {
        q.memorySelection.push(Number(memoryCell.dataset.memoryIndex));
        updateSpatialResponse(
          q,
          document.getElementById("quiz-visual"),
          document.getElementById("quiz-submit"),
        );
        const feedback = document.getElementById("quiz-feedback");
        feedback.textContent = "";
        feedback.className = "quiz-feedback";
      }
      return;
    }
  }
  if (
    event.target.closest(".memory-reset") &&
    activeSession &&
    !activeSession.answered
  ) {
    const q = activeSession.questions[activeSession.index];
    if (q.visual === "spatial") {
      q.memorySelection = [];
      updateSpatialResponse(
        q,
        document.getElementById("quiz-visual"),
        document.getElementById("quiz-submit"),
      );
      return;
    }
  }
  const anagramTile = event.target.closest(".anagram-tile");
  if (anagramTile && activeSession && !activeSession.answered) {
    const q = activeSession.questions[activeSession.index];
    if (q.visual === "anagram") {
      const index = Number(anagramTile.dataset.anagramIndex),
        at = q.selectedLetters.indexOf(index);
      if (at >= 0) q.selectedLetters.splice(at, 1);
      else q.selectedLetters.push(index);
      refreshAnagram(
        q,
        document.getElementById("quiz-visual"),
        document.getElementById("quiz-submit"),
      );
      const feedback = document.getElementById("quiz-feedback");
      feedback.textContent = "";
      feedback.className = "quiz-feedback";
      return;
    }
  }
  if (
    event.target.closest("[data-anagram-reset]") &&
    activeSession &&
    !activeSession.answered
  ) {
    const q = activeSession.questions[activeSession.index];
    if (q.visual === "anagram") {
      q.selectedLetters = [];
      refreshAnagram(
        q,
        document.getElementById("quiz-visual"),
        document.getElementById("quiz-submit"),
      );
      return;
    }
  }
  if (event.target.closest("#download-stats-png")) {
    exportStatisticsPng();
    return;
  }
  const tab = event.target.closest("[data-tab]");
  if (tab) {
    navigate(tab.dataset.tab);
    return;
  }
  const launch = event.target.closest(".start-quiz");
  if (launch) {
    openMode("quick", launch.closest("#screen-home") ? "home" : "tasks");
    return;
  }
  const tile = event.target.closest("[data-open-task]");
  if (tile) {
    openMode(tile.dataset.openTask, "tasks");
    return;
  }
  const mode = event.target.closest("[data-mode]");
  if (mode) {
    startSession(mode.dataset.mode);
    return;
  }
  if (event.target.closest(".mode-back")) {
    navigate(modeOrigin);
    return;
  }
  if (event.target.closest(".quiz-close")) {
    clearStimulusTimers();
    navigate(quizOrigin);
    return;
  }
  if (event.target.closest("#quiz-submit")) {
    processAnswer();
    return;
  }
  const answer = event.target.closest(".quiz-answer");
  if (answer && activeSession && !activeSession.answered) {
    activeSession.selected = Number(answer.dataset.answer);
    document
      .querySelectorAll(".quiz-answer")
      .forEach((b) => b.classList.toggle("selected", b === answer));
    const f = document.getElementById("quiz-feedback");
    f.textContent = "";
    f.className = "quiz-feedback";
    return;
  }
  if (event.target.closest("#result-again") && activeSession) {
    startSession(activeSession.level);
    return;
  }
  const result = event.target.closest("[data-result-tab]");
  if (result) navigate(result.dataset.resultTab);
});
document.addEventListener("keydown", (event) => {
  if (
    (event.target.id === "numeric-answer" ||
      event.target.matches("[data-path-step]")) &&
    event.key === "Enter"
  ) {
    event.preventDefault();
    processAnswer();
    return;
  }
  const tile = event.target.closest("[data-open-task]");
  if (
    tile &&
    !event.target.closest("button") &&
    (event.key === "Enter" || event.key === " ")
  ) {
    event.preventDefault();
    openMode(tile.dataset.openTask, "tasks");
  }
});
window.WorkBrainStore = {
  get: () => JSON.parse(JSON.stringify(data)),
  save: (next) => {
    data = { ...data, ...next };
    saveState();
    renderTotals();
    renderTaskCards();
    renderAccuracyList();
    renderCalendars();
  },
};
const loadingScreen = document.getElementById("loading-screen");
if (loadingScreen) {
  const delay = Math.max(0, 520 - (performance.now() - loadingStartedAt));
  setTimeout(() => {
    loadingScreen.classList.add("is-ready");
    loadingScreen.setAttribute("aria-hidden", "true");
    setTimeout(() => loadingScreen.remove(), 340);
  }, delay);
}
