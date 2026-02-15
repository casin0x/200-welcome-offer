/**
 * Lightweight analytics module for the 200% Welcome Offer landing page.
 *
 * - Tracks page views and CTA clicks
 * - Uses `navigator.sendBeacon` for fire-and-forget delivery to `/api/track`
 * - Logs every event to `console.debug` for dev visibility
 */

export interface AnalyticsEvent {
  /** Event name, e.g. "page_view", "cta_click" */
  event: string;
  /** Additional key-value metadata */
  properties?: Record<string, string | number | boolean>;
  /** ISO-8601 timestamp (auto-filled) */
  timestamp?: string;
}

/**
 * Send an analytics event to `/api/track` via beacon, and log to console.debug.
 */
function send(evt: AnalyticsEvent): void {
  const payload: AnalyticsEvent = {
    ...evt,
    timestamp: new Date().toISOString(),
  };

  // Dev visibility
  console.debug('[analytics]', payload.event, payload.properties ?? {});

  // Fire-and-forget POST
  try {
    const blob = new Blob([JSON.stringify(payload)], {
      type: 'application/json',
    });
    navigator.sendBeacon('/api/track', blob);
  } catch {
    // Silently ignore -- analytics must never break the page
  }
}

/**
 * Track a page view. Call once on mount.
 */
export function trackPageView(page?: string): void {
  send({
    event: 'page_view',
    properties: {
      page: page ?? window.location.pathname,
      referrer: document.referrer || '(direct)',
      url: window.location.href,
    },
  });
}

/**
 * Track a CTA click (CLAIM BONUS, JOIN NOW, HOW IT WORKS, etc.).
 */
export function trackCTAClick(label: string, href?: string): void {
  send({
    event: 'cta_click',
    properties: {
      label,
      ...(href ? { href } : {}),
    },
  });
}

/**
 * Track an arbitrary link click (email, social, footer links, etc.).
 */
export function trackLinkClick(label: string, href: string): void {
  send({
    event: 'link_click',
    properties: {
      label,
      href,
    },
  });
}

/**
 * Track a lead capture form submission.
 */
export function trackFormSubmit(
  formName: string,
  fields?: Record<string, string | number | boolean>,
): void {
  send({
    event: 'form_submit',
    properties: {
      form: formName,
      ...(fields ?? {}),
    },
  });
}
