import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  handleLead,
  parseLead,
  buildHtml,
  buildSubject,
  DEFAULT_FROM,
  FIELD_LIMITS,
} from '../api/lead.ts';

const env = { RESEND_API_KEY: 're_test', LEAD_NOTIFY_EMAIL: 'owner@example.com' };

const validLead = {
  fullName: 'Test Driver',
  phoneNumber: '555-0100',
  serviceNeeded: 'Jump Start',
  currentLocation: 'I-10 and Beltway 8',
  vehicleYearMakeModel: '2019 Honda Civic',
  message: 'Battery dead',
  source: 'test',
  pagePath: '/',
  website: '',
};

function post(body) {
  return new Request('https://example.com/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function fakeSend(status = 200) {
  const calls = [];
  const send = async (url, init) => {
    calls.push({ url, init, payload: JSON.parse(init.body) });
    return new Response(status === 200 ? '{"id":"x"}' : 'nope', { status });
  };
  return { send, calls };
}

test('valid lead is emailed through Resend', async () => {
  const { send, calls } = fakeSend();
  const res = await handleLead(post(validLead), env, send);
  assert.equal(res.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer re_test');
  assert.deepEqual(calls[0].payload.to, ['owner@example.com']);
  assert.equal(calls[0].payload.from, DEFAULT_FROM);
  assert.match(calls[0].payload.text, /Phone: 555-0100/);
});

test('LEAD_FROM_EMAIL overrides the default sender', async () => {
  const { send, calls } = fakeSend();
  await handleLead(post(validLead), { ...env, LEAD_FROM_EMAIL: 'R7 <dispatch@r7roadside.com>' }, send);
  assert.equal(calls[0].payload.from, 'R7 <dispatch@r7roadside.com>');
});

test('HTML in fields is escaped in the email body', () => {
  const html = buildHtml({ ...validLead, message: '<a href="http://evil">click</a>' });
  assert.ok(!html.includes('<a href'));
  assert.ok(html.includes('&lt;a href=&quot;http://evil&quot;&gt;'));
});

test('subject has no line breaks and is capped', () => {
  const subject = buildSubject({ ...validLead, fullName: 'A\r\nBcc: x@y.z' + 'n'.repeat(200) });
  assert.ok(!/[\r\n]/.test(subject));
  assert.ok(subject.length < 160);
});

test('honeypot submissions send nothing but look successful', async () => {
  const { send, calls } = fakeSend();
  const res = await handleLead(post({ ...validLead, website: 'spam.example' }), env, send);
  assert.equal(res.status, 200);
  assert.equal(calls.length, 0);
});

test('missing required fields return 400 and send nothing', async () => {
  const { send, calls } = fakeSend();
  const res = await handleLead(post({ ...validLead, phoneNumber: '  ' }), env, send);
  assert.equal(res.status, 400);
  assert.equal(calls.length, 0);
});

test('non-string fields and bad JSON return 400', async () => {
  const { send } = fakeSend();
  assert.equal((await handleLead(post({ ...validLead, fullName: { x: 1 } }), env, send)).status, 400);
  assert.equal((await handleLead(post('{not json'), env, send)).status, 400);
});

test('long fields are cut, not rejected', () => {
  const parsed = parseLead({ ...validLead, message: 'x'.repeat(5000) });
  assert.equal(parsed.lead.message.length, FIELD_LIMITS.message);
});

test('missing configuration returns 500 instead of pretending to succeed', async () => {
  const { send, calls } = fakeSend();
  const res = await handleLead(post(validLead), {}, send);
  assert.equal(res.status, 500);
  assert.equal(calls.length, 0);
});

test('Resend failure returns 502 so the form shows its call-us message', async () => {
  const { send } = fakeSend(403);
  const res = await handleLead(post(validLead), env, send);
  assert.equal(res.status, 502);
});

test('GET is refused', async () => {
  const res = await handleLead(new Request('https://example.com/api/lead'), env, fakeSend().send);
  assert.equal(res.status, 405);
});
