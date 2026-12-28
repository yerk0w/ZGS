# zgs.kz

Одностраничный сайт ТОО «ZetGlobalSupport» на Next.js.

    npm install
    npm run dev      # разработка, http://localhost:3000
    npm run build    # готовый сайт в папке out

Папку `out` можно загрузить на любой хостинг, Node.js на сервере не нужен.

- Тексты, контакты, товары и марки: `lib/data.ts`
- 3D-кабель: `lib/cable.ts`
- Цвета и отступы: `app/globals.css`
- Отправка заявки: `components/RequestForm.tsx`

Фото: Unsplash (бесплатная лицензия). Шрифты: Sofia Sans Condensed и Golos Text (OFL). 3D: three.js (MIT).

## Публикация

После каждого пуша `.github/workflows/pages.yml` собирает сайт и публикует его на GitHub Pages.
Один раз нужно включить: Settings → Pages → Source → GitHub Actions.
