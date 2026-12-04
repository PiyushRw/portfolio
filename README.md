# Piyush Rawat — portfolio

## Run locally

```sh
npm ci
npm run dev
```

The site runs at `http://localhost:3000`. The contact form sends via Telegram only when `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are set on the server. Set them in a local, untracked `.env.local` or in your deployment environment. Never prefix these variables with `NEXT_PUBLIC_`. Direct email remains available without Telegram or JavaScript.

## Verify

```sh
npx playwright install chromium
npm run build
npm test
```

Playwright starts a loopback server and replaces Telegram requests at the server boundary; it does not send real messages or need credentials. The GitHub Actions workflow repeats the build and tests using the production server (`CI=1`).
