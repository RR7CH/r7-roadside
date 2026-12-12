// Vercel Function: POST /api/lead
// Receives a booking from the site's forms and emails it to R7 through Resend.
//
// Environment variables (set in Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY     required. Resend API key (starts with re_).
//   LEAD_NOTIFY_EMAIL  required. Inbox that receives each lead.
//   LEAD_FROM_EMAIL    optional. Sender, e.g. "R7 Roadside <dispatch@r7roadside.com>".
//                      Defaults to Resend's test sender, which can only deliver to the
//                      email address the Resend account was created with.

declare const process: { env: Record<string, string | undefined> };

export const DEFAULT_FROM = 'R7 Roadside Leads <onboarding@resend.dev>';

// Max stored length per field. Longer values are cut, not rejected, so a real
// customer with a long note still gets through.
export const FIELD_LIMITS = {
  fullName: 120,
  phoneNumber: 40,
  serviceNeeded: 120,
  vehicleYearMakeModel: 160,
  currentLocation: 300,
  message: 2000,
  source: 120,
  pagePath: 300,
} as const;

type LeadField = keyof typeof FIELD_LIMITS;
export type Lead = Partial<Record<LeadField, string>> & {
  fullName: string;
  phoneNumber: string;
};

const REQUIRED: LeadField[] = ['fullName', 'phoneNumber', 'serviceNeeded', 'currentLocation'];

const LABELS: Record<LeadField, string> = {
  fullName: 'Name',
  phoneNumber: 'Phone',
  serviceNeeded: 'Service',
  vehicleYearMakeModel: 'Vehicle',
  currentLocation: 'Location',
  message: 'Message',
  source: 'Form',
  pagePath: 'Page',
};

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

/** Safe for an email header: no CR/LF or other control characters, length-capped. */
export function sanitizeHeader(value: unknown, max = 120): string {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

export type ParseResult = { lead: Lead } | { spam: true } | { error: string };

export function parseLead(body: unknown): ParseResult {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Invalid request body' };
  }
  const raw = body as Record<string, unknown>;

  // Hidden honeypot field: real visitors never fill it in.
  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return { spam: true };
  }

  const out: Partial<Record<LeadField, string>> = {};
  for (const field of Object.keys(FIELD_LIMITS) as LeadField[]) {
    const value = raw[field];
    if (value === undefined || value === null) continue;
    if (typeof value !== 'string') return { error: `Invalid field: ${field}` };
    const trimmed = value.trim().slice(0, FIELD_LIMITS[field]);
    if (trimmed) out[field] = trimmed;
  }

  if (REQUIRED.some((field) => !out[field])) {
    return { error: 'Missing required fields' };
  }
  return { lead: out as Lead };
}

export function buildSubject(lead: Lead): string {
  return `New R7 lead: ${sanitizeHeader(lead.serviceNeeded, 60)} for ${sanitizeHeader(lead.fullName, 60)}`;
}

export function buildText(lead: Lead): string {
  return (Object.keys(LABELS) as LeadField[])
    .filter((field) => lead[field])
    .map((field) => `${LABELS[field]}: ${lead[field]}`)
    .join('\n');
}

export function buildHtml(lead: Lead): string {
  const rows = (Object.keys(LABELS) as LeadField[])
    .filter((field) => lead[field])
    .map(
      (field) =>
        `<tr><td style="padding:4px 12px 4px 0"><strong>${LABELS[field]}</strong></td><td style="padding:4px 0">${escapeHtml(lead[field])}</td></tr>`,
    )
    .join('');
  return `<h2>New R7 Roadside lead</h2><table>${rows}</table>`;
}

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

type Env = Record<string, string | undefined>;

export async function handleLead(
  request: Request,
  env: Env = process.env,
  send: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== 'POST') return json(405, { error: 'Method not allowed' });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: 'Invalid JSON' });
  }

  const parsed = parseLead(body);
  if ('spam' in parsed) return json(200, { ok: true }); // look normal to bots, send nothing
  if ('error' in parsed) return json(400, { error: parsed.error });

  const apiKey = env.RESEND_API_KEY;
  const to = env.LEAD_NOTIFY_EMAIL;
  if (!apiKey || !to) {
    console.error('lead: RESEND_API_KEY or LEAD_NOTIFY_EMAIL is not set');
    return json(500, { error: 'Lead delivery is not configured' });
  }

  const { lead } = parsed;
  const res = await send('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_FROM_EMAIL || DEFAULT_FROM,
      to: [to],
      subject: buildSubject(lead),
      text: buildText(lead),
      html: buildHtml(lead),
    }),
  });

  if (!res.ok) {
    console.error('lead: Resend returned', res.status, await res.text().catch(() => ''));
    return json(502, { error: 'Lead delivery failed' });
  }
  return json(200, { ok: true });
}

export function POST(request: Request): Promise<Response> {
  return handleLead(request);
}
