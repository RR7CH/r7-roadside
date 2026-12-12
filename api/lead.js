// Vercel Function: POST /api/lead
// Receives the R7 booking / hero form and emails the lead through Resend.
// Env: RESEND_API_KEY (sending-only key for mail.r7roadside.com), NOTIFICATION_EMAIL

const FROM = 'R7 Roadside Leads <dispatch@mail.r7roadside.com>';

const esc = (v) =>
  String(v ?? '')
    .slice(0, 2000)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export async function POST(request) {
  let lead;
  try {
    lead = await request.json();
  } catch {
    return json(400, { error: 'Invalid JSON' });
  }

  const name = (lead.fullName || '').trim();
  const phone = (lead.phoneNumber || '').trim();
  if (!name || !phone) return json(400, { error: 'Name and phone are required' });
  if (lead.website) return json(200, { ok: true }); // honeypot

  const rows = [
    ['Name', name],
    ['Phone', phone],
    ['Service', lead.serviceNeeded || 'Not selected'],
    ['Vehicle', lead.vehicleYearMakeModel || 'Not provided'],
    ['Location', lead.currentLocation || 'Not provided'],
    ['Message', lead.message || '—'],
    ['Form', lead.source || 'website'],
    ['Page', lead.pagePath || '/'],
    ['Submitted', lead.capturedAt || new Date().toISOString()],
  ];

  const digits = phone.replace(/[^\d+]/g, '');
  const html = `
    <h2 style="font-family:Arial,sans-serif">New R7 website lead</h2>
    <p style="font-family:Arial,sans-serif"><a href="tel:${esc(digits)}" style="font-size:18px;font-weight:bold">Call ${esc(phone)}</a></p>
    <table style="font-family:Arial,sans-serif;border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:4px 12px 4px 0;font-weight:bold;vertical-align:top">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`
        )
        .join('')}
    </table>`;
  const text = rows.map(([k, v]) => `${k}: ${String(v ?? '').slice(0, 2000)}`).join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `website-lead/${digits}/${lead.capturedAt || Date.now()}`.slice(0, 256),
    },
    body: JSON.stringify({
      from: FROM,
      to: [process.env.NOTIFICATION_EMAIL],
      subject: `New lead: ${String(lead.serviceNeeded || 'Roadside').slice(0, 60)} – ${name.slice(0, 60)}`,
      html,
      text,
      tags: [{ name: 'type', value: 'website_lead' }],
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return json(502, { error: 'Could not send lead' });
  }
  return json(200, { ok: true });
}
