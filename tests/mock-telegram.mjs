// Loaded only by the Playwright server. Never allow a request to Telegram.
const realFetch = globalThis.fetch;
process.env.TELEGRAM_BOT_TOKEN = 'local-playwright';
process.env.TELEGRAM_CHAT_ID = 'local-playwright';

globalThis.fetch = async (input, options) => {
  const url = new URL(input instanceof Request ? input.url : input);
  if (url.hostname !== 'api.telegram.org') return realFetch(input, options);
  const payload = JSON.parse(options.body);
  if (payload.text.includes('Mock delivery failure')) throw new Error('Synthetic network failure');
  if (payload.text.includes('Mock provider refusal')) return Response.json({ ok: false });
  const ok = url.pathname === '/botlocal-playwright/sendMessage' && options.method === 'POST' &&
    payload.chat_id === 'local-playwright' && payload.parse_mode === 'HTML' &&
    payload.text.includes('<b>Name:</b> Test &lt;Person&gt; &amp; Co') &&
    payload.text.includes('<b>Email:</b> test@example.com') && !payload.text.includes('<Person>');
  return Response.json({ ok });
};
