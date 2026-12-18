export type Category = 'all' | 'ai' | 'product' | 'web' | 'experiment';

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'repo' | 'bot';
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<Category, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  short: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  cover: { type: 'image'; src: string; alt: string } | { type: 'pulse' };
  layout: 'wide' | 'narrow';
  note?: string;
}

export const filters: { id: Category; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'ai', label: 'AI' },
  { id: 'product', label: 'Продукты' },
  { id: 'web', label: 'Веб' },
  { id: 'experiment', label: 'Эксперименты' },
];

export const projects: Project[] = [
  {
    id: 'luma',
    index: '01',
    title: 'Luma',
    subtitle: 'Карта-соцсеть живых заметок',
    category: 'product',
    categoryLabel: 'Продукт',
    year: '2026',
    role: 'Продуктовый дизайн, фронтенд, архитектура',
    short:
      'Карта, на которой город становится понятнее: заметки с TTL, реакции и сообщения рядом с тобой.',
    challenge:
      'Обычные соцсети теряют контекст места: лента не знает, где ты находишься и что происходит вокруг. Нужна была карта, где контент живёт ограниченное время и привязан к точке.',
    solution:
      'Спроектировал и собрал веб-приложение вокруг карты: метки-заметки с категориями и сроком жизни, реакции, личные сообщения и опциональное отображение пользователей строго по согласию и только 18+.',
    highlights: [
      'Метки-заметки с категориями и TTL, реакции и комментарии',
      'Карта на MapLibre GL JS с бесплатными тайлами',
      'Supabase: Postgres + PostGIS, Auth, Realtime, Storage',
      'Cloudflare Turnstile для защиты регистрации',
      'Личные сообщения и опциональный показ на карте по согласию',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'MapLibre GL JS', 'Supabase', 'Turnstile'],
    links: [
      { label: 'Открыть демо', href: 'https://luma-premium-preview.vercel.app', kind: 'live' },
      { label: 'Репозиторий', href: 'https://github.com/orskiyghost-png/Luma', kind: 'repo' },
    ],
    cover: {
      type: 'image',
      src: 'shots/luma.jpg',
      alt: 'Первый экран Luma: крупный заголовок «Город становится понятнее, когда люди делятся важным» и карточка карты',
    },
    layout: 'wide',
    note: 'Демо-превью работает на бесплатных тарифах Vercel и Supabase.',
  },
  {
    id: 'pulse',
    index: '02',
    title: 'PULSE',
    subtitle: 'Живой радар города',
    category: 'product',
    categoryLabel: 'Продукт',
    year: '2026',
    role: 'Дизайн, фронтенд, интеграции',
    short:
      'Гиперлокальная карта городских сигналов: ЖКХ, события, вайб района и соседский бартер в реальном времени.',
    challenge:
      'Городские события разбросаны по чатам и пабликам. Нужно было одно место, где сигналы видны на карте, обновляются мгновенно и защищены от спама.',
    solution:
      'Собрал полноэкранную карту с кластеризацией и pulse-маркерами, поиском городов с плавным перелётом, авторизацией и общей лентой событий. Реакции и комментарии работают с optimistic UI, новые сигналы приходят через Supabase Realtime.',
    highlights: [
      'Полноэкранная Leaflet-карта с кластеризацией и pulse-маркерами',
      'Поиск городов через Nominatim и Browser Geolocation API',
      'Supabase Auth, Postgres, RLS и Realtime-синхронизация',
      'Оптимистичные реакции и комментарии, личные сообщения',
      'Модерация, админ-панель и антиспам на стороне базы',
      'Spring-анимации Framer Motion, skeleton loading, glass UI',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Leaflet', 'Supabase', 'Framer Motion', 'Radix UI', 'Turnstile'],
    links: [
      { label: 'Открыть демо', href: 'https://russia-s-website.vercel.app', kind: 'live' },
      { label: 'Репозиторий', href: 'https://github.com/orskiyghost-png/Russia-s-Website-', kind: 'repo' },
    ],
    cover: { type: 'pulse' },
    layout: 'narrow',
    note: 'На демо карта может показывать водяные знаки бесплатного тайлового провайдера.',
  },
  {
    id: 'surport',
    index: '03',
    title: 'SurPort',
    subtitle: 'Сайт-визуал ИИ-агента для сбора данных',
    category: 'ai',
    categoryLabel: 'AI-продукт',
    year: '2026',
    role: 'Продуктовый дизайн, фронтенд, WebGL',
    short:
      'Пользователь подключает свой ключ провайдера и выбирает модель — агент собирает данные под роль и задачу и отдаёт результат таблицей, документом или JSON.',
    challenge:
      'Сбор вводных для задачи обычно превращается в длинную анкету. Нужно было показать, как агент сам строит опросник по шагам, проверяет полноту ответов и не перепродаёт ключи пользователя.',
    solution:
      'Спроектировал лендинг-визуал продукта с анимированным WebGL-фоном «шёлк», секциями моделей, шагов работы, ролей и форматов результата. Тёмная сцена с красным шёлком стала характером проекта.',
    highlights: [
      'Анимированный WebGL-фон «шёлк» на OGL',
      'Три модели: Sur 1, Sur Docs и Sur Brief',
      'Четыре шага: ключ провайдера, модель, роль, результат',
      'Форматы выгрузки: CSV/XLSX, DOCX/PDF, чек-листы, JSON',
      'Адаптивная вёрстка и доступное меню разделов',
    ],
    stack: ['React 19', 'Vite', 'JavaScript', 'OGL / WebGL', 'CSS'],
    links: [
      { label: 'Открыть архивную версию', href: 'archive/index.html', kind: 'live' },
      { label: 'Исходники в ветке surport-app', href: 'https://github.com/orskiyghost-png/SurkPort/tree/surport-app', kind: 'repo' },
    ],
    cover: {
      type: 'image',
      src: 'shots/surport.jpg',
      alt: 'Первый экран SurPort: заголовок «Данные, которые агент собирает сам» на фоне красного WebGL-шёлка',
    },
    layout: 'wide',
    note: 'Исходная версия сайта сохранена в ветке surport-app и доступна как архивная страница.',
  },
  {
    id: 'ecstasy',
    index: '04',
    title: 'Ecstasy',
    subtitle: 'AI-агент для Telegram',
    category: 'ai',
    categoryLabel: 'AI-продукт',
    year: '2026',
    role: 'Фулстек, Telegram Mini App, Cloudflare',
    short:
      'Telegram Mini App и API на одном Cloudflare Worker: бот @ecstasy_aibot, чаты с агентом, база D1 и идемпотентный вебхук.',
    challenge:
      'Нужен был компактный продукт, который живёт целиком в бесплатной инфраструктуре: Mini App, API и бот без отдельного сервера и лишних сервисов.',
    solution:
      'Собрал каркас на одном Cloudflare Worker: Vite-фронтенд Mini App, API здоровья, вебхук Telegram с проверкой секретного заголовка и идемпотентностью на D1, защищённую настройку и smoke-проверки в CI.',
    highlights: [
      'Mini App с проверкой подписи Telegram',
      'Единый Worker для SPA и API',
      'D1-миграции и идемпотентная обработка вебхуков',
      'Health-check, smoke-тесты и GitHub Actions',
      'Бот @ecstasy_aibot и канал Ecstasy AI',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Cloudflare Workers', 'D1', 'Telegram Bot API'],
    links: [
      { label: 'Открыть Mini App', href: 'https://ecstasy.orskiyghost.workers.dev', kind: 'live' },
      { label: 'Бот в Telegram', href: 'https://t.me/ecstasy_aibot', kind: 'bot' },
      { label: 'Репозиторий', href: 'https://github.com/orskiyghost-png/Ecstasy', kind: 'repo' },
    ],
    cover: {
      type: 'image',
      src: 'shots/ecstasy.jpg',
      alt: 'Интерфейс Ecstasy: тёмная боковая панель с разделами «Чаты», «Агент», «Профиль» и карточка входа через Telegram',
    },
    layout: 'narrow',
    note: 'Mini App открывается внутри Telegram — в обычном браузере показывается экран с подсказкой.',
  },
  {
    id: 'zaebalportfolio',
    index: '05',
    title: 'ZAEBALPORTFOLIO',
    subtitle: 'Редакционное портфолио как дизайн-объект',
    category: 'web',
    categoryLabel: 'Веб',
    year: '2026',
    role: 'Арт-дирекшн, дизайн, фронтенд',
    short:
      'Многостраничное портфолио в эстетике печатного журнала: бумага, чернила, алый акцент, крупная типографика и Motion.',
    challenge:
      'Хотелось уйти от шаблонной сетки карточек и собрать сайт, который сам по себе демонстрирует уровень: типографику, сетку, движение и внимание к состояниям.',
    solution:
      'Спроектировал систему на бумажном фоне с алым акцентом: шесть маршрутов, отдельная типографическая композиция для каждого экрана, пружинные переходы и reveal-анимации на Motion, дизайн-токены без UI-фреймворка.',
    highlights: [
      'Шесть маршрутов: главная, работы, кейс, о себе, контакт, 404',
      'Собственные дизайн-токены и модульная сетка',
      'Пружинные переходы и reveal-анимации на Motion',
      'Self-hosted шрифты Unbounded, Onest и JetBrains Mono',
      'Деплой на GitHub Pages через Actions',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Motion', 'React Router', 'CSS'],
    links: [
      { label: 'Открыть сайт', href: 'https://orskiyghost-png.github.io/ZAEBALPORTFOLIO/', kind: 'live' },
      { label: 'Репозиторий', href: 'https://github.com/orskiyghost-png/ZAEBALPORTFOLIO', kind: 'repo' },
    ],
    cover: {
      type: 'image',
      src: 'shots/zaebal.jpg',
      alt: 'Первый экран ZAEBALPORTFOLIO: крупный чёрно-алый заголовок и фотография красной скульптуры справа',
    },
    layout: 'wide',
  },
  {
    id: 'arisha',
    index: '06',
    title: 'Arisha',
    subtitle: '«Для Арины» — интерактивная история',
    category: 'experiment',
    categoryLabel: 'Эксперимент',
    year: '2026',
    role: 'Арт, фронтенд, звук',
    short:
      'Сайт-подарок с пиксельной вселенной: сердца на canvas, синтезированный звук, смена тем и маленькая история на одном экране.',
    challenge:
      'Подарок не должен был быть открыткой. Нужна была интерактивная сцена с характером, которая работает на телефоне, не требует бэкенда и запоминается с первого экрана.',
    solution:
      'Собрал одностраничную сцену на чистом HTML, Canvas и Web Audio: пиксельные сердца живут на canvas, звук синтезируется в браузере, а переключатели темы меняют настроение всей истории.',
    highlights: [
      'Canvas-сцена с пиксельными частицами-сердцами',
      'Звук и музыка без внешних файлов',
      'Светлая и тёмная тема, переключатель настроения',
      'Один HTML-файл без сборки и бэкенда',
    ],
    stack: ['HTML', 'Canvas 2D', 'Web Audio API', 'CSS', 'SVG-спрайты'],
    links: [
      { label: 'Открыть сайт', href: 'https://arisha-beta.vercel.app', kind: 'live' },
      { label: 'Репозиторий', href: 'https://github.com/orskiyghost-png/Arisha', kind: 'repo' },
    ],
    cover: {
      type: 'image',
      src: 'shots/arisha.jpg',
      alt: 'Экран приветствия Arisha: тёмный фон, пиксельные сердца и кнопка «Начать»',
    },
    layout: 'narrow',
    note: 'На первом экране есть звук — включите его, чтобы услышать сцену целиком.',
  },
];
