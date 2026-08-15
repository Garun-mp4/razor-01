import { LEGAL_DOCUMENT_VERSION } from '../src/shared/legal.js';

const MAX_BODY_SIZE = 16 * 1024;

function json(res, status, payload) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(payload);
}

function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  return {};
}

function escapeTelegramHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function getChatIds() {
  return [...new Set(String(process.env.TELEGRAM_CHAT_IDS || '').split(/[\s,]+/).map((id) => id.trim()).filter(Boolean))];
}

function validate(payload) {
  const name = String(payload.name || '').trim();
  const phone = String(payload.phone || '').trim();
  const question = String(payload.question || '').trim();
  const consent = payload.consent === true;
  const phoneDigits = phone.replace(/\D/g, '');

  if (name.length < 2 || name.length > 80) return 'Укажите корректное имя.';
  if (phoneDigits.length < 10 || phoneDigits.length > 15) return 'Укажите корректный номер телефона.';
  if (question.length > 1000) return 'Вопрос слишком длинный.';
  if (!consent) return 'Необходимо согласие на обработку данных.';
  if (payload.consentVersion !== LEGAL_DOCUMENT_VERSION) return 'Версия согласия устарела.';
  return null;
}

function formatTimestamp() {
  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'short',
    timeStyle: 'medium',
    timeZone: 'Europe/Moscow',
  }).format(new Date());
}

function messageFor(payload) {
  return [
    '<b>Новая заявка / RAZOR 01</b>',
    '',
    `<b>Имя:</b> ${escapeTelegramHtml(payload.name.trim())}`,
    `<b>Телефон:</b> ${escapeTelegramHtml(payload.phone.trim())}`,
    `<b>Вопрос:</b> ${escapeTelegramHtml(String(payload.question || '').trim() || '—')}`,
    '',
    '<b>Согласие:</b> да',
    `<b>Версия:</b> ${escapeTelegramHtml(LEGAL_DOCUMENT_VERSION)}`,
    `<b>Дата и время:</b> ${escapeTelegramHtml(formatTimestamp())}`,
  ].join('\n');
}

async function sendToTelegram(chatId, text) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: controller.signal,
    });
    const result = await response.json().catch(() => ({}));
    return response.ok && result.ok === true;
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { ok: false, message: 'Метод не поддерживается.' });
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > MAX_BODY_SIZE) return json(res, 413, { ok: false, message: 'Слишком большой запрос.' });

  let payload;
  try {
    payload = parseBody(req);
  } catch {
    return json(res, 400, { ok: false, message: 'Некорректный формат запроса.' });
  }

  // Honeypot: pretend a spam submission succeeded without forwarding it.
  if (String(payload.company || '').trim()) return json(res, 200, { ok: true });

  const validationError = validate(payload);
  if (validationError) return json(res, 400, { ok: false, message: validationError });

  const token = String(process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const chatIds = getChatIds();
  if (!token || chatIds.length === 0) {
    console.error('Telegram configuration is incomplete.');
    return json(res, 503, { ok: false, message: 'Сервис временно недоступен. Попробуйте позже.' });
  }

  try {
    const results = await Promise.all(chatIds.map((chatId) => sendToTelegram(chatId, messageFor(payload))));
    if (results.some((success) => !success)) {
      console.error('Telegram delivery failed for one or more configured recipients.');
      return json(res, 502, { ok: false, message: 'Не удалось передать заявку. Попробуйте ещё раз.' });
    }
    return json(res, 200, { ok: true });
  } catch (error) {
    console.error('Telegram request failed:', error instanceof Error ? error.name : 'unknown');
    return json(res, 502, { ok: false, message: 'Не удалось передать заявку. Попробуйте ещё раз.' });
  }
}
