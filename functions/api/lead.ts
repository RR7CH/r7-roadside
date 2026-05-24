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
    const body = await request.json<any>();
    const { name, phone, location, service, urgency, message, source } = body;

    if (!name || !phone || !location || !service) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }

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
    const isHighPriority = urgency === 'emergency' || urgency === 'urgent';
    const subject = isHighPriority
      ? `🔥 URGENT: ${service} request from ${name}`
      : `New lead: ${service} request from ${name}`;

    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'R7 Roadside <dispatch@r7roadside.com>',
        to: env.NOTIFICATION_EMAIL,
        subject,
        html: `
          <h2>New Service Request</h2>
          <table>
            <tr><td><strong>Name:</strong></td><td>${name}</td></tr>
            <tr><td><strong>Phone:</strong></td><td>${phone}</td></tr>
            <tr><td><strong>Location:</strong></td><td>${location}</td></tr>
            <tr><td><strong>Service:</strong></td><td>${service}</td></tr>
            <tr><td><strong>Urgency:</strong></td><td>${urgency || 'standard'}</td></tr>
            <tr><td><strong>Message:</strong></td><td>${message || 'N/A'}</td></tr>
            <tr><td><strong>Source:</strong></td><td>${source || 'website'}</td></tr>
          </table>
          <p><a href="https://airtable.com/${env.AIRTABLE_BASE_ID}">View in Airtable</a></p>
        `,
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
