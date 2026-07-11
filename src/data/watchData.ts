export type EditionId = 'steel' | 'titanium' | 'noir-gold';

export interface EditionMaterialConfig {
  bezelColor: string;
  bezelMetalness: number;
  bezelRoughness: number;
  buttonMetalColor: string;
  handAccentColor: string;
  backplateColor: string;
  bandTint: string;
  keyLightColor: string;
  rimLightColor: string;
  rimLightIntensity: number;
  accentLightColor: string;
  envIntensity: number;
}

export interface WatchEdition {
  id: EditionId;
  ref: string;
  name: string;
  subtitle: string;
  shortLabel: string;
  caseMaterial: string;
  finish: string;
  strap: string;
  weight: string;
  price: string;
  editionRun: string;
  description: string;
  accentHex: string;
  accentSoftHex: string;
  badgeBg: string;
  swatchGradient: string;
  materials: EditionMaterialConfig;
}

export interface MacroCallout {
  id: string;
  index: string;
  title: string;
  metric: string;
  subtitle: string;
  description: string;
  positionClass: string;
  range: [number, number];
}

export interface CalibreLayer {
  id: string;
  code: string;
  name: string;
  material: string;
  thickness: string;
  description: string;
}

export interface SpecItem {
  category: string;
  label: string;
  value: string;
  detail: string;
}

export const WATCH_EDITIONS: WatchEdition[] = [
  {
    id: 'steel',
    ref: 'REF. V01-904L',
    name: 'Сталь 904L',
    subtitle: 'Мануфактурный хронограф · Сатинированный корпус',
    shortLabel: 'Сталь 904L',
    caseMaterial: 'Сталь 904L холодной ковки',
    finish: 'Радиальное сатинирование и зеркальные фаски',
    strap: 'Интегрированный карбон-каучук, раскладывающаяся застёжка',
    weight: '118 г',
    price: '2 450 000 ₽',
    editionRun: 'Серия 250 экз.',
    description:
      'Классическая архитектура мануфактурного хронографа в коррозионностойкой стали 904L. Контраст продольного сатинирования ушек и полированных вручную рёбер подчёркивает геометрию тахиметрического безеля.',
    accentHex: '#C9CED6',
    accentSoftHex: '#E6EAF0',
    badgeBg: 'rgba(201, 206, 214, 0.14)',
    swatchGradient: 'linear-gradient(135deg, #E6EAF0 0%, #98A1AF 55%, #5C6370 100%)',
    materials: {
      bezelColor: '#D6DBE3',
      bezelMetalness: 0.94,
      bezelRoughness: 0.2,
      buttonMetalColor: '#E1E6EE',
      handAccentColor: '#C8A96A',
      backplateColor: '#C9CED6',
      bandTint: '#2A2E35',
      keyLightColor: '#F3F6FA',
      rimLightColor: '#A9C0DC',
      rimLightIntensity: 3.4,
      accentLightColor: '#C8A96A',
      envIntensity: 1.15,
    },
  },
  {
    id: 'titanium',
    ref: 'REF. V01-TI5',
    name: 'Титан Grade 5',
    subtitle: 'Микробластированный корпус · Антрацитовый тон',
    shortLabel: 'Титан Grade 5',
    caseMaterial: 'Титановый сплав Grade 5 (Ti-6Al-4V)',
    finish: 'Микроструйная обработка, титановый безель с DLC-гравировкой',
    strap: 'Плетёный карбон с титановой клипсой',
    weight: '79 г',
    price: '2 890 000 ₽',
    editionRun: 'Серия 150 экз.',
    description:
      'Облегчённая инструментальная версия из авиационного титана Grade 5. Приглушённый графитовый блеск рассеивает студийный свет, фокусируя взгляд на микрорельефе счётчиков хронографа.',
    accentHex: '#8FA8C8',
    accentSoftHex: '#C1D4EB',
    badgeBg: 'rgba(143, 168, 200, 0.15)',
    swatchGradient: 'linear-gradient(135deg, #9AA5B4 0%, #58616E 52%, #2B3038 100%)',
    materials: {
      bezelColor: '#6D7684',
      bezelMetalness: 0.88,
      bezelRoughness: 0.34,
      buttonMetalColor: '#8B96A6',
      handAccentColor: '#9CC2EB',
      backplateColor: '#626A77',
      bandTint: '#1F242C',
      keyLightColor: '#DCE8F7',
      rimLightColor: '#7EA7D8',
      rimLightIntensity: 3.8,
      accentLightColor: '#90B8E8',
      envIntensity: 1.05,
    },
  },
  {
    id: 'noir-gold',
    ref: 'REF. V01-AU18',
    name: 'Noir Gold 18K',
    subtitle: 'Обсидиановый DLC · Золото оттенка шампань',
    shortLabel: 'Noir Gold',
    caseMaterial: 'Обсидиановая сталь DLC и золото 18K 750 пробы',
    finish: 'Алмазоподобное чёрное покрытие и полированный золотой рант',
    strap: 'Матовый карбон с золотой пряжкой 18K',
    weight: '142 г',
    price: '4 180 000 ₽',
    editionRun: 'Лимит 50 экз.',
    description:
      'Вечерняя интерпретация калибра Cal. 01: глубокий матовый чёрный корпус в сочетании с тёплым золотом оттенка шампань на безеле, заводной головке и стрелках хронографа.',
    accentHex: '#C8A96A',
    accentSoftHex: '#E5CA8F',
    badgeBg: 'rgba(200, 169, 106, 0.16)',
    swatchGradient: 'linear-gradient(135deg, #E7CB8E 0%, #C8A96A 48%, #3B3120 100%)',
    materials: {
      bezelColor: '#D6B472',
      bezelMetalness: 0.96,
      bezelRoughness: 0.17,
      buttonMetalColor: '#DFBF7C',
      handAccentColor: '#E8CA86',
      backplateColor: '#C5A260',
      bandTint: '#171614',
      keyLightColor: '#FFF3DC',
      rimLightColor: '#E0BA6E',
      rimLightIntensity: 4.1,
      accentLightColor: '#C8A96A',
      envIntensity: 1.25,
    },
  },
];

export const MACRO_CALLOUTS: MacroCallout[] = [
  {
    id: 'dial',
    index: '01',
    title: 'Многоуровневый циферблат',
    metric: '0,40 мм · ГИЛЬОШЕ',
    subtitle: 'Утопленные счётчики хронографа',
    description:
      'Ажурные накопители с концентрическим микрорельефом и накладными часовыми метками с фасетной огранкой обеспечивают мгновенную считываемость показаний при любом угле освещения.',
    positionClass: 'lg:left-10 lg:top-1/2 lg:-translate-y-1/2',
    range: [0.0, 0.34],
  },
  {
    id: 'bezel',
    index: '02',
    title: 'Тахиметрический безель',
    metric: '400 ЕД/Ч · ЛАЗЕР',
    subtitle: 'Цельнофрезерованный рант 41 мм',
    description:
      'Выверенная геометрия скоса под углом 24° улавливает боковой свет и защищает выпуклое сапфировое стекло с двусторонним просветлением от боковых ударов.',
    positionClass: 'lg:right-10 lg:top-1/2 lg:-translate-y-1/2',
    range: [0.33, 0.67],
  },
  {
    id: 'pushers',
    index: '03',
    title: 'Кнопки и заводная головка',
    metric: '1,8 Н · КОЛОННОЕ КОЛЕСО',
    subtitle: 'Тактильный отклик пуска и сброса',
    description:
      'Прямоугольные пушеры сопряжены напрямую с рычагами колонного колеса, формируя ровное, сухое нажатие без люфта при старте, остановке и мгновенном обнулении хронографа.',
    positionClass: 'lg:left-10 lg:bottom-16',
    range: [0.66, 1.0],
  },
];

export const CALIBRE_LAYERS: CalibreLayer[] = [
  {
    id: 'crystal',
    code: 'СЛОЙ 01 · +1,80 ММ',
    name: 'Сапфировое стекло с антибликом',
    material: 'Монокристаллический корунд · 9 по шкале Мооса',
    thickness: '2,2 мм',
    description:
      'Сферическая шлифовка и семислойное двустороннее просветление устраняют до 99,4% паразитных бликов.',
  },
  {
    id: 'bezel-hands',
    code: 'СЛОЙ 02 · +1,00 ММ',
    name: 'Безель и комплект стрелок',
    material: 'Алмазная огранка · Super-LumiNova BGW9',
    thickness: '3,1 мм',
    description:
      'Сбалансированная центральная секундная стрелка хронографа движется с шагом 1/8 секунды без дрожания.',
  },
  {
    id: 'movement',
    code: 'СЛОЙ 03 · БАЗОВАЯ ПЛАТИНА',
    name: 'Мануфактурный калибр Cal. 01',
    material: '312 деталей · 39 рубинов · 4 Гц',
    thickness: '6,4 мм',
    description:
      'Интегрированный хронограф с колонным колесом, вертикальной фрикционной муфтой и спиралью Бреге.',
  },
  {
    id: 'caseback',
    code: 'СЛОЙ 04 · −0,95 ММ',
    name: 'Задняя крышка и моноблок',
    material: 'Герметичность 10 ATM · 6 винтов',
    thickness: '2,4 мм',
    description:
      'Гравированная задняя крышка с двойным уплотнительным кольцом защищает механизм от перепадов давления и магнитных полей.',
  },
];

export const TECHNICAL_SPECS: SpecItem[] = [
  {
    category: 'МЕХАНИЗМ',
    label: 'Калибр',
    value: 'VÉRONIQUE Cal. 01',
    detail: 'Автоматический хронограф с колонным колесом и вертикальным сцеплением',
  },
  {
    category: 'КИНЕМАТИКА',
    label: 'Частота баланса',
    value: '28 800 пк/ч (4 Гц)',
    detail: 'Свободно колеблющийся баланс, спираль с концевой кривой Бреге',
  },
  {
    category: 'ЭНЕРГИЯ',
    label: 'Запас хода',
    value: '72 часа',
    detail: 'Два последовательно соединённых заводных барабана',
  },
  {
    category: 'АРХИТЕКТУРА',
    label: 'Состав калибра',
    value: '312 деталей · 39 камней',
    detail: 'Мосты декорированы Côtes de Genève и ручным англяжем',
  },
  {
    category: 'КОРПУС',
    label: 'Габариты',
    value: '41,0 × 12,8 мм',
    detail: 'От ушка до ушка 48,2 мм, сапфировое стекло с двойным AR',
  },
  {
    category: 'ЗАЩИТА',
    label: 'Водонепроницаемость',
    value: '100 м / 10 ATM',
    detail: 'Завинчивающаяся заводная головка с тройным уплотнением',
  },
  {
    category: 'ТОЧНОСТЬ',
    label: 'Сертификация',
    value: '−1 / +2 сек/сут',
    detail: 'Индивидуальный 15-дневный контроль в 6 положениях',
  },
  {
    category: 'ФУНКЦИИ',
    label: 'Индикация',
    value: 'Хронограф 1/8 сек',
    detail: 'Центральная секундная стрелка, 30-минутный и 12-часовой накопители',
  },
];
