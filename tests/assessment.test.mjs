import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailto, buildMessage, normalizeWebsite, validateRequest } from '../src/lib/assessment.mjs';
import { onRequestPost } from '../functions/api/assessment.js';

const valid = { name: 'Sam', business: 'North Roofing', email: 'sam@example.com', website: 'example.com', industry: 'Roofing', location: 'Surrey', stall: 'Response time', outcome: 'Quotes\nwait', permission: true, token: 't', utm_source: 'google' };
const env = { RESEND_API_KEY: 'test', ASSESSMENT_FROM: 'Leads <leads@example.com>', TURNSTILE_SECRET_KEY: 'test' };

/** Call the endpoint with stand-ins for the bot check and email services. */
async function post(body, { settings = env, human = true, emailStatus = 200, type = 'application/json' } = {}) {
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), headers: init.headers, body: JSON.parse(init.body) });
    return String(url).includes('siteverify') ? Response.json({ success: human }) : Response.json({}, { status: emailStatus });
  };
  try {
    const request = new Request('https://example.com/api/assessment', { method: 'POST', headers: { 'Content-Type': type }, body: typeof body === 'string' ? body : JSON.stringify(body) });
    const response = await onRequestPost({ request, env: settings });
    return { status: response.status, json: await response.json(), calls };
  } finally {
    globalThis.fetch = realFetch;
  }
}

test('valid request passes and website is completed', () => {
  const { data, errors } = validateRequest(valid);
  assert.deepEqual(errors, {});
  assert.equal(data.website, 'https://example.com/');
});
test('required fields, email, length and consent are enforced', () => {
  assert.deepEqual(Object.keys(validateRequest({}).errors).sort(), ['business', 'email', 'industry', 'location', 'name', 'permission', 'stall']);
  assert.ok(validateRequest({ ...valid, email: 'nope' }).errors.email);
  assert.ok(validateRequest({ ...valid, outcome: 'x'.repeat(701) }).errors.outcome);
  assert.ok(validateRequest({ ...valid, stall: 'Made up' }).errors.stall);
  assert.ok(validateRequest({ ...valid, permission: 'false' }).errors.permission);
});
test('unsafe or malformed websites are rejected', () => {
  for (const bad of ['javascript:alert(1)', 'ftp://example.com', 'nodots']) assert.equal(normalizeWebsite(bad), null);
});
test('line breaks cannot forge message lines or the subject', () => {
  const { data } = validateRequest({ ...valid, business: 'A\nEmail: fake@example.com' });
  assert.doesNotMatch(buildMessage(data).subject, /\n/);
  assert.equal(buildMessage(data).text.match(/^Email:/gm).length, 1);
});
test('backup email keeps the longest accepted answer', () => {
  const { data } = validateRequest({ ...valid, outcome: 'é'.repeat(700) });
  assert.ok(decodeURIComponent(buildMailto(data)).includes('é'.repeat(700)));
});
test('endpoint delivers once per content with reply-to set to the visitor', async () => {
  const first = await post(valid);
  const second = await post(valid);
  assert.equal(first.status, 200);
  const email = first.calls[1];
  assert.deepEqual(email.body.to, ['sales@klicksmartai.com']);
  assert.deepEqual(email.body.reply_to, ['sam@example.com']);
  assert.match(email.body.text, /^Lead ID: K2C-[0-9A-F]{16}\n/);
  assert.match(email.body.text, /utm_source: google/);
  assert.equal(email.headers['Idempotency-Key'], second.calls[1].headers['Idempotency-Key']);
});
test('endpoint sends nothing when unconfigured, invalid or automated', async () => {
  const unset = await post(valid, { settings: {} });
  assert.deepEqual([unset.status, unset.calls.length], [503, 0]);
  const invalid = await post({ ...valid, email: '' });
  assert.deepEqual([invalid.status, invalid.calls.length], [422, 0]);
  assert.equal((await post({ ...valid, token: '' })).calls.length, 0);
  const bot = await post(valid, { human: false });
  assert.deepEqual([bot.status, bot.calls.length], [403, 1]);
});
test('endpoint reports bad input and delivery failures', async () => {
  assert.equal((await post('{')).status, 400);
  assert.equal((await post('null')).status, 422);
  assert.equal((await post(valid, { type: 'text/plain' })).status, 415);
  assert.equal((await post('x'.repeat(10_001))).status, 413);
  assert.equal((await post(valid, { emailStatus: 500 })).status, 502);
});
