# Pāvila draudze — Next.js

Redizains pavilniekiem.lv: Next.js (App Router, Turbopack) + Tailwind CSS v4 + TypeScript + Feather Icons.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000  (Turbopack по умолчанию)
npm run build && npm start
npm run lint
```

## Как поменять логотип

1. Замените файл `public/logo.png` (подойдёт и `.svg`, и `.webp`) или положите новый файл рядом.
2. В `lib/data.ts` поправьте блок `site.logo`: `src` (путь от `/public`), `width` и `height` — реальные размеры нового файла (нужны для правильных пропорций).
3. Иконка вкладки браузера: замените `app/icon.png` (или положите `app/icon.svg`).

Логотип показывается в шапке, подвале и мобильном меню через один компонент `components/Logo.tsx`.
Текущий логотип чёрный, поэтому в тёмных местах (подвал, мобильное меню) он белеет через CSS (`invert`).
Если новый логотип цветной — уберите проп `invert` в `Footer.tsx` и `Header.tsx` или добавьте второй файл для тёмного фона.

Совет: исходник логотипа маленький (202×246 px). Для чёткости на retina-экранах лучше векторный `.svg`.

## Структура

```
app/                    страницы (App Router)
  page.tsx              главная
  svetrunas/            архив (фильтр по серии и поиск через ?serija= и ?q=)
  svetrunas/[slug]/     страница одной проповеди (YouTube-плеер)
  vesture/ musu-atzinas/ aktualitates/ foto/ kontakti/ ziedot/
components/             Header (мобильное меню), Footer, Logo, Icon, PageHero, Wave, SermonCard, Btn, CopyButton
lib/data.ts             ВЕСЬ контент: проповеди, история, расписание, реквизиты, меню
app/globals.css         цвета и градиенты темы (Tailwind v4 @theme)
```

Чтобы добавить проповедь — добавьте объект в массив `sermons` в `lib/data.ts` (новые сверху). `youtubeId` — id видео.

## Что отличается от исходного package.json

- `@tailwindcss/turbopack` заменён на `@tailwindcss/postcss` + `postcss`. Пакета `@tailwindcss/turbopack` я не нашёл: по документации Next.js Tailwind v4 подключается через PostCSS (`postcss.config.mjs`), а Turbopack (бандлер Next 16 по умолчанию) обрабатывает его сам.
- Версии `next`, `react`, `tailwindcss`, `feather-icons-react` оставлены как в вашем файле, но НЕ проверены установкой (при подготовке не было доступа к npm). Если `npm install` ругается на версию — поставьте актуальную: `npm i next@latest react@latest react-dom@latest`, `npm i -D tailwindcss@latest @tailwindcss/postcss@latest` (версии tailwindcss и @tailwindcss/postcss должны совпадать).
- Иконки изолированы в `components/Icon.tsx`: если `feather-icons-react` не подойдёт, можно заменить на `react-feather`, правя только этот файл.

## TODO перед запуском

- `site.facebook` в `lib/data.ts` — поставить прямую ссылку на Facebook.
- Страницы «Par sīkdatnēm» и «Par mājaslapu» ещё не перенесены.
- Фото-альбомы (`albums`) — пример; нужны реальные альбомы и картинки (`next/image`).
- Карта на странице контактов — схематичная заглушка; нужен адрес церкви и реальная карта.
- Формы обратной связи нет намеренно (нет бэкенда); можно добавить через Server Action.
- Превью проповедей — градиенты; можно подтянуть миниатюры YouTube (`next/image` + `images.remotePatterns` для `i.ytimg.com`).
- Проповедь от 01.11.2026 на старом сайте названа «Kompromisa ceļš», но текст — про Tiesas dienu; здесь заголовок «Tiesas diena: bieds vai cerība?». Проверьте.
