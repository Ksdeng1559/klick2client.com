/**
 * POST /api/assessment - receives the landing page form and emails it to sales.
 *
 * Settings (hosting dashboard, never in this repository):
 *   RESEND_API_KEY        secret  email delivery key
 *   ASSESSMENT_FROM       text    verified sender, e.g. "Klick2Client <leads@example.com>"
 *   TURNSTILE_SECRET_KEY  secret  bot check key
 *   ASSESSMENT_TO         text    optional; defaults to the sales address
 *
 * Until all three required settings exist the endpoint answers 503 and the page
 * offers a pre-filled email instead, so a request is never silently lost.
 * Logs record outcomes only, never the visitor's personal details.
 */
import { SALES_EMAIL, buildMessage, validateRequest } from '../../src/lib/assessment.mjs';

const MAX_BODY_BYTES = 10_000;
const UPSTREAM_TIMEOUT_MS = 8_000;

const reply = (status, body) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const log = (event, detail = {}) => console.log(JSON.stringify({ scope: 'assessment', event, ...detail }));

/** Ask the bot-check service whether this visitor's one-time token is genuine. */
async function passesBotCheck(token, env, request) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    body: JSON.stringify({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: request.headers.get('CF-Connecting-IP') ?? undefined,
    }),
  });
  const result = await response.json();
  if (!result.success) log('bot_check_rejected', { codes: result['error-codes'] });
  return result.success === true;
}

/** Same content gives the same lead ID, so a double click cannot create two leads. */
async function createLeadId(text) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  const hex = [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `K2C-${hex.slice(0, 16).toUpperCase()}`;
}

/** Email the lead to sales. Replying to that email goes straight to the visitor. */
async function sendToSales(data, env) {
  const { subject, text } = buildMessage(data);
  const leadId = await createLeadId(text);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `assessment/${leadId}`,
    },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    body: JSON.stringify({
      from: env.ASSESSMENT_FROM,
      to: [env.ASSESSMENT_TO || SALES_EMAIL],
      reply_to: [data.email],
      subject,
      text: `Lead ID: ${leadId}\n${text}`,
    }),
  });
  if (!response.ok) throw new Error(`email provider returned ${response.status}`);
  return leadId;
}

export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY || !env.ASSESSMENT_FROM || !env.TURNSTILE_SECRET_KEY) {
    log('not_configured');
    return reply(503, { error: 'unavailable' });
  }
  // Requiring JSON stops other websites from posting plain forms to this address.
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) {
    return reply(415, { error: 'unsupported' });
  }

  let raw;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).length > MAX_BODY_BYTES) return reply(413, { error: 'too_large' });
    raw = JSON.parse(body);
  } catch {
    return reply(400, { error: 'bad_request' });
  }

  const { data, errors } = validateRequest(raw);
  if (Object.keys(errors).length) {
    log('invalid', { fields: Object.keys(errors) });
    return reply(422, { error: 'invalid', errors });
  }

  let leadId;
  try {
    if (!(await passesBotCheck(raw.token, env, request))) return reply(403, { error: 'bot_check' });
    leadId = await sendToSales(data, env);
  } catch (error) {
    log('delivery_failed', { reason: error.message });
    return reply(502, { error: 'delivery_failed' });
  }
  log('delivered', { leadId, source: data.utm_source || 'direct' });
  return reply(200, { ok: true });
}
