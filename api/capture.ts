/**
 * Serverless endpoint: POST /api/capture
 *
 * Receives email/Telegram lead capture submissions, logs them,
 * and syncs to Customer.io for lead nurturing journeys.
 */

export interface CapturePayload {
  email: string;
  telegram?: string;
}

export interface CaptureRequest {
  method: string;
  body: string | CapturePayload;
}

export interface CaptureResponse {
  status: (code: number) => CaptureResponse;
  json: (data: Record<string, unknown>) => void;
  setHeader: (key: string, value: string) => void;
  end: () => void;
}

const CIO_TRACK_URL = 'https://track.customer.io/api/v1';

async function identifyInCio(email: string, telegram: string | null): Promise<void> {
  const siteId = process.env.CUSTOMERIO_SITE_ID;
  const apiKey = process.env.CUSTOMERIO_API_KEY;
  if (!siteId || !apiKey) return;

  const auth = 'Basic ' + Buffer.from(`${siteId}:${apiKey}`).toString('base64');

  // Identify the lead
  await fetch(`${CIO_TRACK_URL}/customers/${encodeURIComponent(email)}`, {
    method: 'PUT',
    headers: { 'Authorization': auth, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email,
      ...(telegram ? { telegram_handle: telegram } : {}),
      lead_source: '200-welcome-offer',
      welcome_offer_type: 'tiered_ladder',
      offer_tiers: '25_50_75_100',
      lead_captured_at: Math.floor(Date.now() / 1000),
    }),
  });

  // Fire lead_captured event
  await fetch(`${CIO_TRACK_URL}/customers/${encodeURIComponent(email)}/events`, {
    method: 'POST',
    headers: { 'Authorization': auth, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'lead_captured',
      data: {
        source: '200-welcome-offer',
        offer: '200_percent_first_deposit',
        offer_version: 'tiered_ladder',
        tiers: '25_50_75_100',
        telegram: telegram || undefined,
        captured_at: new Date().toISOString(),
      },
    }),
  });
}

export default function handler(req: CaptureRequest, res: CaptureResponse): void {
  // CORS headers for client-side fetch
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const payload: CapturePayload =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    if (!payload.email || typeof payload.email !== 'string') {
      res.status(400).json({ error: 'Email is required' });
      return;
    }

    // Log the lead capture
    console.log(
      JSON.stringify({
        _source: 'lead_capture',
        email: payload.email,
        telegram: payload.telegram || null,
        capturedAt: new Date().toISOString(),
      })
    );

    // Sync to Customer.io (non-blocking)
    identifyInCio(payload.email, payload.telegram || null).catch((err) =>
      console.error('CIO sync error:', err)
    );

    res.status(200).json({ ok: true });
  } catch {
    res.status(400).json({ error: 'Invalid JSON payload' });
  }
}
