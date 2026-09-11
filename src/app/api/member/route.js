import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';
export const runtime = 'nodejs';
export async function GET() { try { const supabase = await getSupabaseServerClient(); const { data: { user }, error } = await supabase.auth.getUser(); if (error || !user) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 }); return NextResponse.json({ ok: true, user: { id: user.id, email: user.email ?? null, displayName: user.user_metadata?.full_name ?? user.email ?? user.id } }); } catch { return NextResponse.json({ ok: false, error: 'internal_error' }, { status: 500 }); } }
