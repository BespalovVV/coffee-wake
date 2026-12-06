import type { MenuCategory, MenuItem } from '../types/cafe';

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'classic',
    label: 'Классика и горячее',
    subtitle: 'Свежеобжаренное зерно, мягкая молочная текстура и согревающие напитки',
  },
  {
    id: 'cold',
    label: 'Холодные напитки',
    subtitle: 'Освежающие кофейные миксы, фреш и лимонады — идеально в тёплую погоду',
  },
  {
    id: 'tea',
    label: 'Чайная карта',
    subtitle: 'Листовой чай от классического чёрного до медовой габы и пуэра',
  },
  {
    id: 'desserts',
    label: 'Десерты',
    subtitle: 'Свежая выпечка и сладости к вашему кофе на витрине каждый день',
  },
  {
    id: 'addons',
    label: 'Добавки',
    subtitle: 'Настройте вкус напитка под ваше настроение',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Классика
  {
    id: 'espresso',
    name: 'Эспрессо',
    category: 'classic',
    description: 'Плотный насыщенный шот с бархатной кремой.',
    prices: [{ volume: '250 мл', price: 130 }],
  },
  {
    id: 'americano',
    name: 'Американо',
    category: 'classic',
    description: 'Чистый вкус эспрессо, смягчённый горячей водой.',
    prices: [
      { volume: '250 мл', price: 140 },
      { volume: '350 мл', price: 150 },
    ],
  },
  {
    id: 'cappuccino',
    name: 'Капучино',
    category: 'classic',
    description: 'Идеальный баланс эспрессо, тёплого молока и нежной пенки.',
    badge: 'Хит',
    prices: [
      { volume: '250 мл', price: 150 },
      { volume: '350 мл', price: 175 },
      { volume: '450 мл', price: 199 },
    ],
  },
  {
    id: 'latte',
    name: 'Латте',
    category: 'classic',
    description: 'Мягкий молочный кофейный напиток с деликатным послевкусием.',
    prices: [
      { volume: '350 мл', price: 179 },
      { volume: '450 мл', price: 210 },
    ],
  },
  {
    id: 'flat-white',
    name: 'Флэт Уайт',
    category: 'classic',
    description: 'Двойная порция эспрессо и тонкий слой глянцевой микропены.',
    prices: [
      { volume: '250 мл', price: 180 },
      { volume: '350 мл', price: 230 },
    ],
  },
  {
    id: 'raf',
    name: 'Раф классический',
    category: 'classic',
    description: 'Сливочно-ванильная нежность, взбитая паром с эспрессо.',
    badge: 'Выбор гостей',
    prices: [
      { volume: '350 мл', price: 250 },
      { volume: '450 мл', price: 280 },
    ],
  },
  {
    id: 'matcha-latte',
    name: 'Матча-латте',
    category: 'classic',
    description: 'Японский зелёный чай матча с мягким взбитым молоком.',
    prices: [{ volume: '350 мл', price: 210 }],
  },
  {
    id: 'cocoa',
    name: 'Какао',
    category: 'classic',
    description: 'Тёплый шоколадный напиток, который любят и взрослые, и дети.',
    prices: [
      { volume: '350 мл', price: 200 },
      { volume: '450 мл', price: 220 },
    ],
  },

  // Холодные напитки
  {
    id: 'espresso-tonic',
    name: 'Эспрессо-тоник',
    category: 'cold',
    description: 'Освежающее сочетание тоника, льда и двойного эспрессо.',
    badge: '350 мл',
    prices: [{ volume: '350 мл', price: 350 }],
  },
  {
    id: 'bumble',
    name: 'Бамбл Апельсин',
    category: 'cold',
    description: 'Слоистый напиток из свежего апельсинового сока, карамели и эспрессо.',
    badge: 'Хит лета',
    prices: [{ volume: '350 мл', price: 350 }],
  },
  {
    id: 'ice-latte',
    name: 'Айс латте',
    category: 'cold',
    description: 'Классический холодный латте со льдом.',
    prices: [{ volume: '350 мл', price: 350 }],
  },
  {
    id: 'ice-matcha',
    name: 'Айс матча-латте',
    category: 'cold',
    description: 'Бодрящий прохладный матча-латте на льду.',
    prices: [{ volume: '350 мл', price: 350 }],
  },
  {
    id: 'fresh-orange',
    name: 'Фреш Апельсин',
    category: 'cold',
    description: 'Свежевыжатый апельсиновый сок без сахара.',
    prices: [
      { volume: '350 мл', price: 350 },
      { volume: '450 мл', price: 400 },
    ],
  },
  {
    id: 'milkshake',
    name: 'Молочный коктейль',
    category: 'cold',
    description: 'Нежный густой коктейль на выбор: ваниль или шоколад.',
    prices: [{ volume: '350 мл', price: 350 }],
  },
  {
    id: 'lemonade-tropical',
    name: 'Лимонад тропический',
    category: 'cold',
    description: 'Яркий фруктовый лимонад собственного приготовления со льдом.',
    prices: [{ volume: '450 мл', price: 350 }],
  },

  // Чай
  {
    id: 'tea-black',
    name: 'Чёрный листовой чай',
    category: 'tea',
    description: 'Классический ароматный чёрный чай глубокого настоя.',
    prices: [
      { volume: '350 мл', price: 110 },
      { volume: '450 мл', price: 130 },
    ],
  },
  {
    id: 'tea-green',
    name: 'Зелёный листовой чай',
    category: 'tea',
    description: 'Лёгкий и освежающий зелёный чай с травянистыми нотами.',
    prices: [
      { volume: '350 мл', price: 110 },
      { volume: '450 мл', price: 130 },
    ],
  },
  {
    id: 'tea-oolong',
    name: 'Молочный Улун',
    category: 'tea',
    description: 'Улун с нежным сливочно-карамельным ароматом.',
    prices: [
      { volume: '350 мл', price: 110 },
      { volume: '450 мл', price: 130 },
    ],
  },
  {
    id: 'tea-gaba',
    name: 'Габа медовая',
    category: 'tea',
    description: 'Расслабляющий тайваньский чай с мягкой медовой сладостью.',
    badge: 'Рекомендуем',
    prices: [
      { volume: '350 мл', price: 110 },
      { volume: '450 мл', price: 130 },
    ],
  },
  {
    id: 'tea-buckwheat',
    name: 'Гречишный чай',
    category: 'tea',
    description: 'Натуральный напиток без кофеина с ароматом овсяного печенья.',
    prices: [
      { volume: '350 мл', price: 110 },
      { volume: '450 мл', price: 130 },
    ],
  },
  {
    id: 'tea-puerh',
    name: 'Пуэр',
    category: 'tea',
    description: 'Бодрящий выдержанный чай с насыщенным древесным вкусом.',
    prices: [
      { volume: '350 мл', price: 110 },
      { volume: '450 мл', price: 130 },
    ],
  },
  {
    id: 'tea-bag',
    name: 'Чай пакетированный',
    category: 'tea',
    description: 'Быстрый классический вариант на выбор.',
    prices: [
      { volume: '250 мл', price: 60 },
      { volume: '350 мл', price: 65 },
      { volume: '450 мл', price: 70 },
    ],
  },

  // Десерты
  {
    id: 'cheesecakes',
    name: 'Чизкейки в ассортименте',
    category: 'desserts',
    description: 'Нежные сливочные чизкейки разных вкусов — любимый выбор наших гостей.',
    badge: 'Хит витрины',
    prices: [{ volume: 'порция', price: 240 }],
  },
  {
    id: 'tartlets',
    name: 'Тарталетки и пирожные',
    category: 'desserts',
    description: 'Свежие десерты из песочного теста с кремом и ягодами.',
    prices: [{ volume: 'порция', price: 210 }],
  },
  {
    id: 'cakes',
    name: 'Кусочек торта дня',
    category: 'desserts',
    description: 'Ежедневно обновляемая витрина тортов к утреннему или вечернему кофе.',
    prices: [{ volume: 'порция', price: 250 }],
  },
  {
    id: 'oreshki',
    name: 'Орешки со сгущёнкой',
    category: 'desserts',
    description: 'Домашнее рассыпчатое печенье с варёной сгущёнкой — вкус детства.',
    prices: [{ volume: 'на витрине', price: 150 }],
  },

  // Добавки
  {
    id: 'addon-syrup',
    name: 'Сироп на выбор',
    category: 'addons',
    description: 'Ваниль, карамель, лесной орех, солёная карамель и другие вкусы.',
    prices: [{ volume: 'добавка', price: 35 }],
  },
  {
    id: 'addon-alt-milk',
    name: 'Альтернативное молоко',
    category: 'addons',
    description: 'Овсяное, кокосовое или миндальное молоко (цена зависит от объёма).',
    prices: [
      { volume: '250 мл', price: 50 },
      { volume: '350 мл', price: 80 },
      { volume: '450 мл', price: 90 },
    ],
  },
  {
    id: 'addon-milk',
    name: 'Молоко или сливки',
    category: 'addons',
    description: 'Дополнительная порция молока или сливок, также есть заменитель сахара.',
    prices: [{ volume: 'добавка', price: 30 }],
  },
  {
    id: 'addon-shot',
    name: 'Дополнительный шот эспрессо',
    category: 'addons',
    description: 'Для тех, кто любит кофе покрепче.',
    prices: [{ volume: 'шот', price: 60 }],
  },
  {
    id: 'addon-honey',
    name: 'Мёд',
    category: 'addons',
    description: 'Натуральный цветочный мёд к чаю или кофе.',
    prices: [{ volume: 'порция', price: 40 }],
  },
];
