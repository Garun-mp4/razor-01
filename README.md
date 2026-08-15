# RAZOR / 01

Vite + vanilla HTML/CSS/JS implementation of the RAZOR landing and legal pages.

## Local start

```bash
npm install
npm run dev
```

## Telegram environment variables

Create the variables in Vercel Project Settings → Environment Variables. Keep the bot token server-side and do not prefix it with `VITE_`.

```env
TELEGRAM_BOT_TOKEN=123456:replace_with_bot_token
TELEGRAM_CHAT_IDS=123456789
```

For several recipients, use one comma-separated value:

```env
TELEGRAM_CHAT_IDS=123456789,987654321
```

Spaces and line breaks are also accepted. To obtain a private chat ID, start a conversation with the bot and use a trusted Telegram update inspector or your own `getUpdates` request. For a group, add the bot to the group and grant the required permission before retrieving the group update. The bot must be able to send messages to every configured chat.

## Build and legal audit

```bash
npm run build
npm run audit:legal
```

The legal audit intentionally reports the operator, date, e-mail, retention period and Telegram placeholders that must be completed before publication.
