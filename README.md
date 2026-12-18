# Сурков Артём — портфолио

Персональный сайт-визитка: **AI Engineer · Motion Design · UI/UX Designer · Художник**.

**Живая версия:** https://orskiyghost-png.github.io/SurkPort/

## О сайте

Одностраничный статичный сайт в редакционной типографике: бумага, чёрные
чернила, один киноварный акцент и две авторские работы. Без сервера, без
трекеров и без внешних CDN — шрифты и изображения лежат в репозитории.

Секции:

- **Hero** — имя, роли, короткое описание и прямые контакты.
- **О себе** — манифест, который проявляется по мере прокрутки, и пара слов о
  подходе к работе.
- **Чем занимаюсь** — четыре направления и инструменты в каждой строке.
- **Контакт** — Telegram [@bigth](https://t.me/bigth), VK [@ase2k](https://vk.com/ase2k),
  GitHub.

Проекты и архивная версия SurPort с сайта убраны; исходники старой версии
SurPort сохранены в ветке `surport-app` этого репозитория.

## Стек

- **React 19 + TypeScript + Vite 7** — статическая сборка.
- **GSAP + ScrollTrigger + Lenis** — сдержанная анимация: маски на входе,
  clip-reveal изображения, скролл-связка манифеста.
- **@fontsource** — локальные шрифты Oranienbaum, Golos Text, JetBrains Mono.
- **GitHub Pages** — деплой через Actions при каждом пуше в `main`.

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173/SurkPort/
npm run build      # tsc --noEmit && vite build → dist/
npm run preview    # http://localhost:4173/SurkPort/
```

`vite.config.ts` задаёт `base: '/SurkPort/'` — это нужно для project-сайта
GitHub Pages.

## Деплой

Workflow `.github/workflows/deploy.yml` собирает сайт, копирует `index.html` в
`404.html` (fallback для SPA) и публикует `dist/` на GitHub Pages.

Если Pages ещё не включены: **Settings → Pages → Build and deployment →
Source: GitHub Actions**, затем запушить в `main` или перезапустить workflow.

## Структура

```text
public/
  art/            две авторские работы (скульптура и процесс)
  favicon.svg
src/
  components/     Header, Hero, About, Capabilities, Contact, Footer, Icons
  data/site.ts    контакты, навигация, направления, манифест
  hooks/          useTheme (localStorage + без вспышки темы)
  lib/scroll.ts   Lenis + ScrollTrigger + scrollToId
  styles/         tokens.css, base.css, app.css
  App.tsx         секции и общий GSAP-контекст
DESIGN.md         дизайн-система «Типографский лист»
```

## Доступность

Семантические ориентиры, skip-link, видимый `focus-visible`, нативное меню с
ловушкой фокуса и закрытием по Escape, контраст текста не ниже 4.5:1,
`prefers-reduced-motion` полностью отключает анимации и Lenis.
