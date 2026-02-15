/**
 * Serverless endpoint: POST /api/capture
 *
 * Receives email/Telegram lead capture submissions and logs them.
 * Compatible with Vercel serverless functions.
 *
 * TODO: Replace console.log with CRM integration (e.g. Airtable, HubSpot,
 * Mailchimp, or a database insert) for production use.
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

export default function handler(req: CaptureRequest, res: CaptureResponse): void {
  // CORS header for client-side fetch
  res.setHeader('Access-Control-Allow-Origin', '*');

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

    // Log the lead capture to stdout (captured by Vercel / your log drain)
    // TODO: In production, send this to your CRM, mailing list, or database
    console.log(
      JSON.stringify({
        _source: 'lead_capture',
        email: payload.email,
        telegram: payload.telegram || null,
        capturedAt: new Date().toISOString(),
      })
    );

    res.status(200).json({ ok: true });
  } catch {
    res.status(400).json({ error: 'Invalid JSON payload' });
  }
}
