/**
 * Serverless endpoint: POST /api/track
 *
 * Receives analytics events sent via navigator.sendBeacon and logs them.
 * Compatible with Vercel serverless functions.
 *
 * In production, replace the console.log with your analytics store
 * (e.g. database insert, queue push, or third-party API call).
 */

export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, string | number | boolean>;
  timestamp?: string;
}

export interface TrackRequest {
  method: string;
  body: string;
}

export interface TrackResponse {
  status: (code: number) => TrackResponse;
  json: (data: Record<string, unknown>) => void;
  setHeader: (key: string, value: string) => void;
  end: () => void;
}

export default function handler(req: TrackRequest, res: TrackResponse): void {
  // Only accept POST
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const event: AnalyticsEvent =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    // Log to stdout (captured by Vercel / your log drain)
    console.log(
      JSON.stringify({
        _source: 'analytics',
        ...event,
        receivedAt: new Date().toISOString(),
      })
    );

    res.status(200).json({ ok: true });
  } catch {
    res.status(400).json({ error: 'Invalid JSON payload' });
  }
}
