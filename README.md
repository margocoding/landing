# bashirov.tech

Next.js (App Router) + TypeScript, без Tailwind: дизайн-система на CSS-переменных (`app/globals.css`).

## Запуск

```bash
npm install
cp .env.example .env.local
npm run dev        # разработка
npm run build && npm start   # production
```

## Что заполнить владельцу

- `data/site.ts` — контакты (Telegram, Email, Kwork, FL.ru, GitHub). Пустые ссылки не показываются.
- `data/projects.ts` — подтверждённые описания кейсов, скриншоты (`public/images/projects/`).
- `data/reviews.ts` — реальные отзывы (`isPlaceholder: false`).
- `.env.local` — Telegram/Resend для заявок, `NEXT_PUBLIC_YM_ID`, коды верификации.
- `app/privacy/page.tsx` — заменить черновик политики юридически выверенным текстом.

## Рендеринг

Все страницы статические (SSG); `/projects/[slug]` — `generateStaticParams` + `dynamicParams = false`.
Единственный динамический маршрут — `POST /api/lead`.

## Заявки

Без настроенных ключей API отвечает 503, форма честно сообщает, что заявка не отправлена.
Защита: honeypot, минимальное время заполнения, rate-limit по IP (в памяти процесса).

## Не проверено

Сборка, Lighthouse и вёрстка на реальных экранах не запускались.
