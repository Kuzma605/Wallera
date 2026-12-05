# Переезд WALLERA с Lovable на Cloudflare

Сайт собирается под Cloudflare Workers (TanStack Start + Nitro, пресет `cloudflare-module`).
Хостинг бесплатный, страницы отдаются уже готовыми с сервера (SSR), поэтому их хорошо видят Google и Яндекс.

## Что изменилось в коде

| Что | Было в Lovable | Стало |
|---|---|---|
| Заявки | База Lovable Cloud | Telegram-бот + ваша база Supabase (работает, если настроен хотя бы один канал) |
| AI-подбор `/ai-advisor` | Шлюз `ai.gateway.lovable.dev` | Подбор по фото через WhatsApp и форма заявки (адрес страницы прежний) |
| SEO | Относительные canonical/og:url | Полные адреса `https://wallera.company/...`, og:image на своём домене, FAQPage и BreadcrumbList, 404 с `noindex`, место под код Яндекс Вебмастера |

## 1. Telegram-бот для заявок (5 минут)

1. В Telegram откройте **@BotFather** → `/newbot` → придумайте имя → получите **токен** вида `123456:ABC...`.
   Токен — это пароль: никому не пересылайте и не вставляйте в код.
2. Напишите своему боту любое сообщение (иначе он не сможет вам писать).
3. Узнайте свой chat id: откройте **@userinfobot** и нажмите Start — он пришлёт `Id`.
   Для группы менеджеров: добавьте бота в группу, напишите в группе сообщение, откройте
   `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и найдите `"chat":{"id":-100...}`.
   Несколько получателей — через запятую.

## 2. Своя база Supabase (не используется, по желанию)

Сейчас заявки приходят только в Telegram, база не подключена. Если понадобится архив заявок:

1. supabase.com → New project (регион ближе к Казахстану, например Frankfurt).
2. SQL Editor → New query → вставьте содержимое `docs/supabase-leads.sql` → Run.
3. Project Settings → API Keys → скопируйте **Project URL** и **secret key** (или `service_role`).
4. Старые заявки из CSV можно загрузить: Table Editor → `leads` → Insert → Import data from CSV.

## 3. Cloudflare: подключить репозиторий

1. dash.cloudflare.com → зарегистрируйтесь → **Workers & Pages** → **Create** → **Import a repository**.
2. Подключите GitHub, выберите репозиторий `Kuzma605/Wallera`.
3. Настройки сборки:
   - Production branch: `main` (для проверки до слияния можно указать `migrate-cloudflare-seo`)
   - Build command: `bun run build`
   - Deploy command: `npx wrangler deploy`
4. После первого деплоя: **Settings → Variables and Secrets** → добавьте:

   | Имя | Тип | Значение |
   |---|---|---|
   | `TELEGRAM_BOT_TOKEN` | Secret | токен от BotFather |
   | `TELEGRAM_CHAT_ID` | Text | ваш chat id (или несколько через запятую) |
   | `SUPABASE_URL` | Text | Project URL вашей базы |
   | `SUPABASE_SERVICE_ROLE_KEY` | Secret | secret key вашей базы |

   Затем **Deployments → Retry deploy**, чтобы переменные подхватились.
5. Откройте временный адрес `wallera.<ваш-аккаунт>.workers.dev` и проверьте:
   главная, каталог, калькулятор, отправка тестовой заявки (должна прийти в Telegram и появиться в Supabase).

## 4. Домен wallera.company

Делать только после того, как временный адрес полностью работает.

1. Почты на домене нет (MX-записей не было), поэтому переносить DNS-записи не нужно.
2. Cloudflare → **Add a domain** → `wallera.company` → бесплатный план. Cloudflare покажет два NS-сервера.
3. В Lovable в настройках домена укажите NS-серверы Cloudflare (если Lovable даёт менять NS).
   Если не даёт — сразу переходите к шагу 5 (перенос домена), он решает то же самое.
4. В Cloudflare → Workers → `wallera` → **Settings → Domains & Routes → Add → Custom domain** →
   `wallera.company` и `www.wallera.company`. Сайт откроется на домене, простоя нет.
5. **Перенос регистрации домена к себе**: в Lovable снимите блокировку переноса и получите
   Auth/EPP-код → Cloudflare → Domain Registration → Transfer Domains → вставьте код.
   Ограничения: домен должен быть зарегистрирован больше 60 дней назад; при переносе оплачивается
   ещё год регистрации. Если Cloudflare не поддерживает зону `.company`, используйте Namecheap.

## 5. После переезда: поисковики

- **Google Search Console**: сайт уже подтверждён мета-тегом. Отправьте `https://wallera.company/sitemap.xml`
  (Индексирование → Файлы Sitemap).
- **Яндекс Вебмастер**: добавьте сайт, выберите подтверждение мета-тегом, скопируйте код
  в `src/config/site.ts` → `verification.yandex`, задеплойте, нажмите «Проверить». Отправьте sitemap.
- Через 1–2 недели проверьте отчёты об ошибках индексации.

## Как вернуть AI-подбор

Нужен свой ключ OpenAI или Google Gemini (оплата по факту). Прежний код — в истории git
(`src/lib/advisor.server.ts`, коммит до `migrate-cloudflare-seo`): заменить `baseURL` шлюза Lovable
на API провайдера и задать ключ секретом в Cloudflare.

## Текущее состояние (5 декабря 2026)

- Сайт: https://wallera.company на Cloudflare Workers (`wallera`), DNS домена на Cloudflare.
- www и http → 301 на https://wallera.company (правило Redirect Rules + Always Use HTTPS).
- Заявки: Telegram (секреты `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` в Runtime variables). Проверка: `/api/leads-status`.
- Почты на домене нет; на сайте контакты только телефон и WhatsApp.
- Google Search Console и Яндекс Вебмастер подтверждены, sitemap принят Google.
- Регистрация домена пока в Lovable (Name.com), перенос возможен после 13.12.2026.
