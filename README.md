# Сурков Артём — портфолио

Персональный сайт-портфолио: **AI Engineer · Motion Design · UI/UX Designer · Художник**.
Одностраничный статический сайт на React 19, TypeScript и Vite, который
публикуется на GitHub Pages без сервера.

- **Демо:** https://orskiyghost-png.github.io/SurkPort/
- **Дизайн-система:** [DESIGN.md](./DESIGN.md)
- **Telegram:** [@bigth](https://t.me/bigth)
- **VK:** [@ase2k](https://vk.com/ase2k)

## Что внутри

- **Hero** с крупной наборной типографикой, вращающимся бейджем, размытыми
  пятнами с параллаксом от курсора и московским временем в реальном времени.
- **Избранные работы** — шесть реальных проектов из GitHub с фильтрами по типу
  (AI, продукты, веб, эксперименты) и бенто-сеткой 7/5. Каждая карточка
  открывает нативный `<dialog>` с задачей, решением, стеком, ролью и ссылками
  на живое демо и репозиторий.
- **Направления** — четыре роли одним процессом: AI-инженерия, motion-дизайн,
  UI/UX-дизайн, художественная практика.
- **О себе** — манифест, который проявляется по мере прокрутки, коллаж работ
  с параллаксом, факты и принципы.
- **Стек**, **контактная панель** с Telegram и VK, подвал.
- Светлая «фарфоровая» и тёмная темы с сохранением выбора, поддержка
  `prefers-reduced-motion`, клавиатурная навигация и видимые фокус-кольца.

## Проекты в портфолио

| # | Проект | Тип | Демо |
| --- | --- | --- | --- |
| 01 | Luma — карта-соцсеть живых заметок | Продукт | https://luma-premium-preview.vercel.app |
| 02 | PULSE — живой радар города | Продукт | https://russia-s-website.vercel.app |
| 03 | SurPort — сайт-визуал ИИ-агента | AI-продукт | `archive/index.html` (архивная версия в `public/archive/`) |
| 04 | Ecstasy — AI-агент для Telegram | AI-продукт | https://ecstasy.orskiyghost.workers.dev |
| 05 | ZAEBALPORTFOLIO — редакционное портфолио | Веб | https://orskiyghost-png.github.io/ZAEBALPORTFOLIO/ |
| 06 | Arisha — интерактивная история | Эксперимент | https://arisha-beta.vercel.app |

Кейсы описывают только то, что подтверждается репозиториями и живыми
демо; ограничения (бесплатные тарифы, водяные знаки тайлов, запуск Mini App
только из Telegram) указаны прямо в тексте.

## Стек

- **React 19**, **TypeScript**, **Vite 7**
- **GSAP + ScrollTrigger** и **Lenis** — сценарии прокрутки и плавный скролл
- **Material Design 3** — семантические токены цвета, форм и движения
- **@fontsource** — локальные шрифты Unbounded, Onest, JetBrains Mono
- Чистый CSS с кастомными свойствами, без UI-фреймворка

## Локальный запуск

Нужен Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:5173/SurkPort/
```

Полезные команды:

```bash
npm run build      # tsc --noEmit && vite build → dist/
npm run preview    # превью продакшен-сборки на http://localhost:4173/SurkPort/
npm run typecheck  # только проверка типов
```

Vite настроен на `base: '/SurkPort/'`, потому что сайт живёт в подпапке
GitHub Pages. Для локальной разработки это учтено в `npm run dev`.

## Деплой

Workflow `.github/workflows/deploy.yml` собирает сайт и публикует `dist/` на
GitHub Pages при каждом пуше в `main` (и по кнопке `workflow_dispatch`).

Что нужно один раз сделать в настройках репозитория:

1. Репозиторий должен быть **публичным** (**Settings → General → Danger Zone →
   Change visibility → Public**), иначе бесплатный GitHub Pages для него
   недоступен.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   Включить Pages автоматически из workflow нельзя: `configure-pages` требует
   для этого токен с правами администратора, а `GITHUB_TOKEN` их не имеет.
3. После включения Pages запустить workflow: вкладка **Actions → Deploy to
   GitHub Pages → Re-run jobs** или новый пуш в `main`.

## Структура

```
src/
  components/   секции и UI-компоненты
  data/         site.ts и projects.ts — весь контент
  hooks/        useTheme, useClock
  lib/          scroll.ts — Lenis, GSAP, блокировка скролла
  styles/       tokens.css, base.css, app.css
public/
  shots/        скриншоты проектов
  art/          художественные работы
  archive/      архивная версия сайта SurPort (React + WebGL)
  favicon.svg, .nojekyll
```
