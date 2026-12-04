import { NextResponse } from 'next/server';
import { validateContact } from '../../data/contact';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const { fields, error } = validateContact(body);
  if (error) return NextResponse.json({ error }, { status: 400 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return NextResponse.json({ error: 'The form is unavailable. Please contact me by email.' }, { status: 503 });
  }

  const { name, email, message } = fields;
  const time = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const text = `📩 <b>New Portfolio Contact!</b>\n\n👤 <b>Name:</b> ${escapeHtml(name)}\n📧 <b>Email:</b> ${escapeHtml(email)}\n💬 <b>Message:</b>\n${escapeHtml(message)}\n\n🕐 <i>${time}</i>`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok && (await response.json()).ok === true) {
      return NextResponse.json({ message: 'Thank you! Your message has been sent.', success: true });
    }
  } catch {
    // Provider responses and network errors may contain private data or credentials.
  }
  return NextResponse.json({ error: 'Failed to send message. Please try again or contact me by email.' }, { status: 502 });
}

function escapeHtml(str) {
  return str.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
