export const contacts = {
  telegram: { handle: '@bigth', href: 'https://t.me/bigth' },
  vk: { handle: '@ase2k', href: 'https://vk.com/ase2k' },
  github: { handle: 'orskiyghost-png', href: 'https://github.com/orskiyghost-png' },
} as const;

export const navItems = [
  { id: 'works', label: 'Работы' },
  { id: 'capabilities', label: 'Направления' },
  { id: 'about', label: 'О себе' },
  { id: 'contact', label: 'Контакт' },
] as const;

export const roles = ['AI Engineer', 'Motion Design', 'UI/UX Designer', 'Художник'] as const;

export interface Capability {
  id: string;
  index: string;
  title: string;
  lead: string;
  text: string;
  tags: string[];
  accent: 'primary' | 'secondary' | 'tertiary' | 'ink';
  icon: 'spark' | 'motion' | 'grid' | 'eye';
}

export const capabilities: Capability[] = [
  {
    id: 'ai',
    index: '01',
    title: 'AI-инженерия',
    lead: 'Модели внутри продукта, а не в демо.',
    text: 'Собираю агентов, пайплайны и инструменты вокруг LLM: сбор данных под задачу, вызовы инструментов, ветвление сценариев и понятные ограничения там, где модель может ошибиться.',
    tags: ['LLM API', 'агенты', 'пайплайны', 'Python', 'Workers'],
    accent: 'primary',
    icon: 'spark',
  },
  {
    id: 'motion',
    index: '02',
    title: 'Motion-дизайн',
    lead: 'Движение объясняет интерфейс.',
    text: 'Проектирую переходы, scroll-сценарии и микровзаимодействия: у каждой анимации есть причина, характер и предел по времени. Слежу за 60 fps, композитными свойствами и reduced motion.',
    tags: ['GSAP', 'ScrollTrigger', 'WebGL', 'Lenis', 'пружины'],
    accent: 'secondary',
    icon: 'motion',
  },
  {
    id: 'ux',
    index: '03',
    title: 'UI/UX-дизайн',
    lead: 'Сетка, токены, состояния.',
    text: 'Веду от структуры и сценариев к прототипу и дизайн-системе. Опираюсь на Material Design 3: семантические роли цвета, типографическая шкала, адаптивные паттерны и доступность по умолчанию.',
    tags: ['Material 3', 'Figma', 'дизайн-системы', 'прототипы', 'a11y'],
    accent: 'tertiary',
    icon: 'grid',
  },
  {
    id: 'art',
    index: '04',
    title: 'Художник',
    lead: 'У каждого проекта свой характер.',
    text: 'Ищу визуальный язык под задачу: типографика, композиция, цвет, свет и детали. Могу собрать арт-направление целиком — от настроения и референсов до готовых графических объектов.',
    tags: ['арт-дирекшн', 'типографика', 'композиция', 'цвет', 'графика'],
    accent: 'ink',
    icon: 'eye',
  },
];

export const principles = [
  {
    index: '01',
    title: 'Сначала задача, потом инструмент.',
    text: 'Стек выбираю после того, как понятны сценарий, ограничения и критерий готовности. Технология не должна быть самоцелью.',
  },
  {
    index: '02',
    title: 'Дизайн, который можно собрать.',
    text: 'Не разделяю макет и код: сетка, токены и движение проектируются вместе с интерфейсом и проверяются в браузере.',
  },
  {
    index: '03',
    title: 'Работает без объяснений.',
    text: 'Интерфейс показывает следующий шаг, отвечает на действие и честно говорит об ограничениях. Красота не отменяет ясность.',
  },
];

export const stackGroups = [
  { group: 'Языки', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML / CSS'] },
  { group: 'Фронтенд', items: ['React 19', 'Vite', 'Next.js', 'GSAP', 'Lenis', 'Tailwind'] },
  { group: 'Бэкенд и данные', items: ['Node.js', 'Cloudflare Workers', 'Supabase', 'PostgreSQL', 'D1'] },
  { group: 'AI', items: ['LLM API', 'агенты', 'RAG', 'вебхуки', 'Telegram Bot API'] },
  { group: 'Дизайн', items: ['Figma', 'Material 3', 'дизайн-токены', 'прототипы', 'motion'] },
];

export const facts = [
  { value: '18', label: 'публичных репозиториев' },
  { value: '6', label: 'избранных кейсов' },
  { value: '4', label: 'направления работы' },
  { value: '2026', label: 'год портфолио' },
];
