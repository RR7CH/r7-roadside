// Run with: npm test  (Node 22+, uses --experimental-strip-types to load the .ts handler)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  onRequest,
  escapeHtml,
  sanitizeSubjectValue,
  parseLead,
  FIELD_LIMITS,
} from '../functions/api/lead.ts';

const env = {
  AIRTABLE_TOKEN: 'test-airtable',
  AIRTABLE_BASE_ID: 'appTEST',
  RESEND_API_KEY: 'test-resend',
  NOTIFICATION_EMAIL: 'dispatch@example.com',
};

async function callHandler(payload, { method = 'POST' } = {}) {
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), body: init?.body ? JSON.parse(init.body) : undefined });
    return new Response('{}', { status: 200 });
  };
  try {
    const request = new Request('https://r7roadside.com/api/lead', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: method === 'POST' ? JSON.stringify(payload) : undefined,
    });
    const res = await onRequest({ request, env });
    return { res, calls };
  } finally {
    globalThis.fetch = realFetch;
  }
}

const valid = { name: 'Jane', phone: '555-0100', location: 'I-95 exit 4', service: 'Tow' };

test('escapeHtml escapes & < > " \'', () => {
  assert.equal(escapeHtml(`<a href="x">Tom & Jerry's</a>`),
    '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;');
});

test('HTML in name is escaped in the email body', async () => {
  const { res, calls } = await callHandler({ ...valid, name: '<a href=x>hi</a>' });
  assert.equal(res.status, 200);
  const email = calls.find((c) => c.url.includes('resend.com')).body;
  assert.ok(email.html.includes('&lt;a href=x&gt;hi&lt;/a&gt;'), email.html);
  assert.ok(!email.html.includes('<a href=x>'));
});

test('every user field is escaped in the email body', async () => {
  const evil = '<img src=x onerror=alert(1)>';
  const payload = { name: evil, phone: evil, location: evil, service: evil, urgency: evil, message: evil, source: evil };
  const { res, calls } = await callHandler(payload);
  assert.equal(res.status, 200);
  const { html } = calls.find((c) => c.url.includes('resend.com')).body;
  assert.ok(!html.includes('<img'), html);
  assert.equal(html.split('&lt;img src=x onerror=alert(1)&gt;').length - 1, 7);
});

test('subject has no CR/LF and values are capped at 120 chars', async () => {
  const { calls } = await callHandler({
    ...valid,
    name: 'Bob\r\nBcc: victim@example.com',
    service: 'S'.repeat(500),
  });
  const { subject } = calls.find((c) => c.url.includes('resend.com')).body;
  assert.ok(!/[\r\n]/.test(subject), subject);
  assert.equal(subject, `New lead: ${'S'.repeat(120)} request from Bob Bcc: victim@example.com`);
  assert.equal(sanitizeSubjectValue('a\nb\r\nc\td'), 'a b c d');
});

test('urgency subject logic unchanged', async () => {
  for (const urgency of ['emergency', 'urgent']) {
    const { calls } = await callHandler({ ...valid, urgency });
    assert.equal(calls[1].body.subject, '🔥 URGENT: Tow request from Jane');
  }
  const { calls } = await callHandler({ ...valid, urgency: 'standard' });
  assert.equal(calls[1].body.subject, 'New lead: Tow request from Jane');
});

test('Airtable record keeps the same fields/defaults and caps message at 2000', async () => {
  const { calls } = await callHandler({ ...valid, message: 'm'.repeat(5000) });
  const airtable = calls.find((c) => c.url.includes('airtable.com'));
  assert.equal(airtable.url, 'https://api.airtable.com/v0/appTEST/Leads');
  const f = airtable.body.fields;
  assert.equal(f.Name, 'Jane');
  assert.equal(f.Urgency, 'standard');
  assert.equal(f.Source, 'website');
  assert.equal(f.Status, 'New');
  assert.equal(f.Message.length, FIELD_LIMITS.message);
  assert.equal(FIELD_LIMITS.message, 2000);
});

test('non-string values are rejected with 400 and nothing is sent', async () => {
  for (const bad of [{ name: ['x'] }, { phone: 5551234 }, { message: { a: 1 } }, { urgency: true }]) {
    const { res, calls } = await callHandler({ ...valid, ...bad });
    assert.equal(res.status, 400, JSON.stringify(bad));
    assert.equal(calls.length, 0);
  }
  assert.ok('error' in parseLead(null));
  assert.ok('error' in parseLead([valid]));
});

test('missing required fields still 400', async () => {
  const { res, calls } = await callHandler({ name: 'Jane' });
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { error: 'Missing required fields' });
  assert.equal(calls.length, 0);
});

test('CORS preflight and 405 unchanged', async () => {
  const pre = await onRequest({ request: new Request('https://x/api/lead', { method: 'OPTIONS' }), env });
  assert.equal(pre.status, 200);
  assert.equal(pre.headers.get('Access-Control-Allow-Origin'), '*');
  assert.equal(pre.headers.get('Access-Control-Allow-Methods'), 'POST, OPTIONS');
  const get = await onRequest({ request: new Request('https://x/api/lead', { method: 'GET' }), env });
  assert.equal(get.status, 405);
});
