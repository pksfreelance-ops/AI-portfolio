import { createClient, type SupabaseClient } from '@supabase/supabase-js';

declare const process: { env: Record<string, string | undefined> };

const ALLOWED_EVENT_TYPES = new Set([
  'page_view',
  'project_open',
  'demo_query',
  'contact_submit',
  'api_health',
]);

function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      eventType?: string;
      target?: string;
      latencyMs?: number;
      statusCode?: number;
      sessionId?: string;
      meta?: Record<string, unknown>;
    };

    const eventType = typeof body.eventType === 'string' ? body.eventType.trim() : '';
    if (!ALLOWED_EVENT_TYPES.has(eventType)) {
      return Response.json(
        { error: 'Invalid or missing eventType.' },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();
    if (!supabaseAdmin) {
      return Response.json({ accepted: true, mode: 'unconfigured' }, { status: 202 });
    }

    const latencyMs =
      typeof body.latencyMs === 'number' && Number.isFinite(body.latencyMs)
        ? Math.max(0, Math.round(body.latencyMs))
        : null;

    const statusCode =
      typeof body.statusCode === 'number' && Number.isFinite(body.statusCode)
        ? Math.round(body.statusCode)
        : null;

    const { error } = await supabaseAdmin.from('site_telemetry').insert({
      event_type: eventType,
      target: typeof body.target === 'string' ? body.target.trim().slice(0, 200) : null,
      latency_ms: latencyMs,
      status_code: statusCode,
      session_id: typeof body.sessionId === 'string' ? body.sessionId.trim().slice(0, 128) : null,
      meta:
        body.meta && typeof body.meta === 'object' && !Array.isArray(body.meta)
          ? body.meta
          : {},
    });

    if (error) {
      console.error('Failed to insert site_telemetry:', error.message);
      return Response.json({ accepted: false }, { status: 202 });
    }

    return Response.json({ accepted: true }, { status: 202 });
  } catch (err) {
    console.error('POST /api/telemetry unexpected error:', err);
    return Response.json({ accepted: false }, { status: 202 });
  }
}
