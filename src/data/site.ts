export const contacts = {
  telegram: { label: 'Telegram', handle: '@bigth', href: 'https://t.me/bigth' },
  vk: { label: 'VK', handle: '@ase2k', href: 'https://vk.com/ase2k' },
  github: { label: 'GitHub', handle: 'orskiyghost-png', href: 'https://github.com/orskiyghost-png' },
} as const;

export const contactList = [contacts.telegram, contacts.vk, contacts.github] as const;

export const navItems = [
  { id: 'about', label: 'О себе' },
  { id: 'capabilities', label: 'Чем занимаюсь' },
  { id: 'contact', label: 'Контакт' },
] as const;

export const roles = ['AI Engineer', 'Motion Design', 'UI/UX Designer', 'Художник'] as const;

export const manifesto =
  'Меня зовут Артём. Работаю на стыке инженерии, дизайна и движения: собираю AI-инструменты, проектирую интерфейсы и оживляю их так, чтобы каждый элемент был на своём месте.';

export interface Capability {
  index: string;
  title: string;
  text: string;
  tools: string[];
}

export const capabilities: Capability[] = [
  {
    index: '01',
    title: 'AI-инженерия',
    text: 'Агенты, пайплайны и инструменты вокруг LLM: сбор данных под задачу, вызовы инструментов, ветвление сценариев.',
    tools: ['LLM API', 'Python', 'Cloudflare Workers', 'Supabase'],
  },
  {
    index: '02',
    title: 'Motion-дизайн',
    text: 'Переходы, scroll-сценарии и микровзаимодействия: движение объясняет интерфейс и не тормозит.',
    tools: ['GSAP', 'ScrollTrigger', 'WebGL', 'Lenis'],
  },
  {
    index: '03',
    title: 'UI/UX-дизайн',
    text: 'Структура, сетка, токены и состояния: от сценария до прототипа и дизайн-системы.',
    tools: ['Figma', 'Material 3', 'дизайн-токены', 'a11y'],
  },
  {
    index: '04',
    title: 'Художник',
    text: 'Визуальный язык проекта: типографика, композиция, цвет и графика.',
    tools: ['арт-дирекшн', 'типографика', 'композиция', 'цвет'],
  },
];
