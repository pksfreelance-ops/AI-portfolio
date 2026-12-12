export type TelemetryEventType =
  | 'page_view'
  | 'project_open'
  | 'demo_query'
  | 'contact_submit'
  | 'api_health';

export interface TrackTelemetryInput {
  eventType: TelemetryEventType;
  target?: string;
  latencyMs?: number;
  statusCode?: number;
  meta?: Record<string, unknown>;
}

const SESSION_STORAGE_KEY = 'portfolio_telemetry_sid';

export function getTelemetrySessionId(): string {
  if (typeof window === 'undefined') return 'ssr';
  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `sid-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `sid-${Date.now()}`;
  }
}

export function trackTelemetry(input: TrackTelemetryInput): void {
  if (typeof window === 'undefined') return;
  try {
    const payload = {
      eventType: input.eventType,
      target: input.target,
      latencyMs: input.latencyMs,
      statusCode: input.statusCode,
      sessionId: getTelemetrySessionId(),
      meta: input.meta ?? {},
    };

    void fetch('/api/telemetry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // Non-blocking telemetry: ignore network errors
    });
  } catch {
    // Never interrupt UI flows
  }
}
