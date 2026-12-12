import { createClient, type SupabaseClient } from '@supabase/supabase-js';

declare const process: { env: Record<string, string | undefined> };

function getAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS || 'pksfreelance@gmail.com';
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function requireAdmin(request: Request, supabaseAdmin: SupabaseClient) {
  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return { error: 'Unauthorized', status: 401 };
  }

  const { data: userData, error: authErr } = await supabaseAdmin.auth.getUser(token);
  if (authErr || !userData?.user) {
    return { error: 'Invalid session token', status: 401 };
  }

  const user = userData.user;
  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('id, email, role, is_blocked')
    .eq('id', user.id)
    .maybeSingle();

  const isAllowlisted = Boolean(
    user.email && getAdminEmails().includes(user.email.toLowerCase())
  );

  if (!profile && isAllowlisted) {
    await supabaseAdmin.from('profiles').upsert(
      {
        id: user.id,
        email: user.email || '',
        full_name: (user.user_metadata?.full_name as string) || 'Admin',
        role: 'admin',
      },
      { onConflict: 'id' }
    );
  } else if (profile?.role !== 'admin' && !isAllowlisted) {
    return { error: 'Forbidden: Admin access required.', status: 403 };
  }

  return { adminUser: user };
}

export async function GET(request: Request) {
  try {
    const supabaseAdmin = getSupabaseAdmin();
    if (!supabaseAdmin) {
      return Response.json(
        { error: 'Supabase server credentials are not configured yet.' },
        { status: 503 }
      );
    }

    const auth = await requireAdmin(request, supabaseAdmin);
    if ('error' in auth) {
      return Response.json({ error: auth.error }, { status: auth.status });
    }

    const [{ data: profiles }, { data: usages }, { data: inquiries }, { data: recentChats }] =
      await Promise.all([
        supabaseAdmin
          .from('profiles')
          .select('id, email, full_name, avatar_url, role, is_blocked, created_at')
          .order('created_at', { ascending: false })
          .limit(100),
        supabaseAdmin
          .from('demo_usage')
          .select('user_id, project_id, messages_used, max_messages, updated_at'),
        supabaseAdmin
          .from('contact_inquiries')
          .select('id, created_at, name, email, subject, message, status')
          .order('created_at', { ascending: false })
          .limit(100),
        supabaseAdmin
          .from('demo_messages')
          .select('id, user_id, project_id, role, content, created_at')
          .order('created_at', { ascending: false })
          .limit(40),
      ]);

    return Response.json({
      users: (profiles || []).map((p) => {
        const userUsages = (usages || []).filter((u) => u.user_id === p.id);
        return { ...p, usages: userUsages };
      }),
      inquiries: inquiries || [],
      recentChats: recentChats || [],
    });
  } catch (err) {
    console.error('GET /api/admin error:', err);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const supabaseAdmin = getSupabaseAdmin();
    if (!supabaseAdmin) {
      return Response.json(
        { error: 'Supabase server credentials are not configured yet.' },
        { status: 503 }
      );
    }

    const auth = await requireAdmin(request, supabaseAdmin);
    if ('error' in auth) {
      return Response.json({ error: auth.error }, { status: auth.status });
    }

    const body = (await request.json().catch(() => ({}))) as {
      action?: string;
      targetUserId?: string;
      projectId?: string;
      maxMessages?: number;
      isBlocked?: boolean;
      inquiryId?: string;
      status?: string;
    };

    if (body.action === 'reset_quota' && body.targetUserId) {
      const projectId = (body.projectId || 'doctor-ai-chatbot').trim();
      const defaultMaxByProject: Record<string, number> = {
        'doctor-ai-chatbot': 5,
        'facebook-sales-agent': 20,
        'whatsapp-business-engine': 20,
      };
      if (!(projectId in defaultMaxByProject)) {
        return Response.json({ error: `Unsupported projectId: "${projectId}".` }, { status: 400 });
      }
      const defaultMax = defaultMaxByProject[projectId];
      const { error } = await supabaseAdmin.from('demo_usage').upsert(
        {
          user_id: body.targetUserId,
          project_id: projectId,
          messages_used: 0,
          max_messages: typeof body.maxMessages === 'number' ? body.maxMessages : defaultMax,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,project_id' }
      );
      if (error) throw error;
      return Response.json({ success: true });
    }

    if (body.action === 'toggle_block' && body.targetUserId) {
      if (body.targetUserId === auth.adminUser.id) {
        return Response.json({ error: 'Cannot block yourself.' }, { status: 400 });
      }
      const { error } = await supabaseAdmin
        .from('profiles')
        .update({ is_blocked: Boolean(body.isBlocked) })
        .eq('id', body.targetUserId);
      if (error) throw error;
      return Response.json({ success: true });
    }

    if (body.action === 'update_inquiry_status' && body.inquiryId && body.status) {
      const allowedStatuses = ['unread', 'in_progress', 'resolved', 'archived'];
      if (!allowedStatuses.includes(body.status)) {
        return Response.json({ error: 'Invalid status' }, { status: 400 });
      }
      const { error } = await supabaseAdmin
        .from('contact_inquiries')
        .update({ status: body.status })
        .eq('id', body.inquiryId);
      if (error) throw error;
      return Response.json({ success: true });
    }

    return Response.json({ error: 'Unsupported admin action' }, { status: 400 });
  } catch (err) {
    console.error('POST /api/admin error:', err);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
