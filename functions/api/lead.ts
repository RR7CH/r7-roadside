export interface Env {
  AIRTABLE_TOKEN: string;
  AIRTABLE_BASE_ID: string;
  RESEND_API_KEY: string;
  NOTIFICATION_EMAIL: string;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Max stored length per lead field. Longer values are truncated, not rejected,
// so a real customer with a long note still gets through.
export const FIELD_LIMITS = {
  name: 120,
  phone: 40,
  location: 300,
  service: 120,
  urgency: 40,
  message: 2000,
  source: 120,
} as const;

export const SUBJECT_VALUE_LIMIT = 120;

type LeadField = keyof typeof FIELD_LIMITS;

export interface Lead {
  name: string;
  phone: string;
  location: string;
  service: string;
  urgency?: string;
  message?: string;
  source?: string;
}

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escape a value for safe interpolation into HTML text or attribute content. */
export function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

/** Make a value safe for an email header: no CR/LF (or other control chars), length-capped. */
export function sanitizeSubjectValue(value: unknown, max = SUBJECT_VALUE_LIMIT): string {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

/**
 * Validate the raw request body. Every lead field must be a string when present.
 * Returns the capped lead, or an error message for a 400 response.
 */
export function parseLead(body: unknown): { lead: Lead } | { error: string } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Invalid request body' };
  }

  const raw = body as Record<string, unknown>;
  const out: Partial<Record<LeadField, string>> = {};

  for (const field of Object.keys(FIELD_LIMITS) as LeadField[]) {
    const value = raw[field];
    if (value === undefined || value === null) continue;
    if (typeof value !== 'string') {
      return { error: `Invalid field: ${field} must be a string` };
    }
    out[field] = value.slice(0, FIELD_LIMITS[field]);
  }

  if (!out.name || !out.phone || !out.location || !out.service) {
    return { error: 'Missing required fields' };
  }

  return { lead: out as Lead };
}

export function isHighPriority(urgency: string | undefined): boolean {
  return urgency === 'emergency' || urgency === 'urgent';
}

export function buildSubject(lead: Lead): string {
  const service = sanitizeSubjectValue(lead.service);
  const name = sanitizeSubjectValue(lead.name);
  return isHighPriority(lead.urgency)
    ? `🔥 URGENT: ${service} request from ${name}`
    : `New lead: ${service} request from ${name}`;
}

export function buildEmailHtml(lead: Lead, airtableBaseId: string): string {
  return `
          <h2>New Service Request</h2>
          <table>
            <tr><td><strong>Name:</strong></td><td>${escapeHtml(lead.name)}</td></tr>
            <tr><td><strong>Phone:</strong></td><td>${escapeHtml(lead.phone)}</td></tr>
            <tr><td><strong>Location:</strong></td><td>${escapeHtml(lead.location)}</td></tr>
            <tr><td><strong>Service:</strong></td><td>${escapeHtml(lead.service)}</td></tr>
            <tr><td><strong>Urgency:</strong></td><td>${escapeHtml(lead.urgency || 'standard')}</td></tr>
            <tr><td><strong>Message:</strong></td><td>${escapeHtml(lead.message || 'N/A')}</td></tr>
            <tr><td><strong>Source:</strong></td><td>${escapeHtml(lead.source || 'website')}</td></tr>
          </table>
          <p><a href="https://airtable.com/${escapeHtml(airtableBaseId)}">View in Airtable</a></p>
        `;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: CORS_HEADERS });
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await request.json<unknown>();
    const parsed = parseLead(body);

    if ('error' in parsed) {
      return new Response(JSON.stringify({ error: parsed.error }), {
        status: 400,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }

    const { lead } = parsed;
    const { name, phone, location, service, urgency, message, source } = lead;

    // Airtable record
    const airtableRes = await fetch(
      `https://api.airtable.com/v0/${env.AIRTABLE_BASE_ID}/Leads`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.AIRTABLE_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fields: {
            Name: name,
            Phone: phone,
            Location: location,
            Service: service,
            Urgency: urgency || 'standard',
            Message: message || '',
            Status: 'New',
            Source: source || 'website',
            CapturedAt: new Date().toISOString(),
          },
        }),
      }
    );

    if (!airtableRes.ok) {
      const err = await airtableRes.text();
      console.error('Airtable error:', err);
      return new Response(JSON.stringify({ error: 'Failed to save lead' }), {
        status: 500,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }

    // Email notification via Resend
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'R7 Roadside <dispatch@r7roadside.com>',
        to: env.NOTIFICATION_EMAIL,
        subject: buildSubject(lead),
        html: buildEmailHtml(lead, env.AIRTABLE_BASE_ID),
      }),
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Lead handler error:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    });
  }
};
