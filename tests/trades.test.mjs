import test from 'node:test';
import assert from 'node:assert/strict';
import { TRADES } from '../src/content/trades.mjs';
import { INDUSTRIES, PRICE, buildMessage, validateRequest } from '../src/lib/assessment.mjs';

test('each trade sends an industry the server accepts', () => {
  assert.deepEqual(TRADES.map(({ industry }) => industry).sort(), [...INDUSTRIES].sort());
});
test('both headline versions state the price above the form', () => {
  for (const { slug, headlines } of TRADES) {
    assert.notEqual(headlines.a.h1, headlines.b.h1, slug);
    for (const { h1, lede } of Object.values(headlines)) assert.ok(`${h1} ${lede}`.includes(PRICE), slug);
  }
});
test('a trade page lead tells sales the ads running and the page version', () => {
  const { data, errors } = validateRequest({ name: 'Sam', business: 'North Roofing', email: 'sam@example.com', industry: 'Roofing', location: 'Surrey', stall: 'Response time', ads: 'Both', page: '/automation-assessment/roofing/b/', permission: true });
  assert.deepEqual(errors, {});
  const { text } = buildMessage(data);
  assert.match(text, /Ads running now: Both/);
  assert.match(text, /Landing page: \/automation-assessment\/roofing\/b\//);
  assert.ok(validateRequest({ ads: 'Billboards' }).errors.ads);
});
