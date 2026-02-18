import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_KEY = process.env.SUPABASE_KEY!;

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface UserInfo {
  id: number;
  user_id: number;
  name: string;
  surname: string;
  city: string;
}

export interface BroadcastContent {
  type: 'text' | 'photo';
  text?: string;
  file_id?: string;
  caption?: string;
}

export interface BroadcastRow {
  id: number;
  admin_id: number;
  content: BroadcastContent;
  status: string;
  total_users: number;
  sent_count: number;
  failed_count: number;
  blocked_count: number;
}

// ─── User helpers ─────────────────────────────────────────────────────────────

export async function findUser(userId: number): Promise<UserInfo | undefined> {
  const { data } = await supabase
    .from('users_info')
    .select('*')
    .eq('user_id', userId)
    .single();
  return data ?? undefined;
}

export async function createUser(
  userId: number,
  name: string,
  surname: string,
  city: string
): Promise<void> {
  await supabase
    .from('users_info')
    .upsert(
      { user_id: userId, name, surname, city },
      { onConflict: 'user_id' }
    );
}

export async function getAllUserIds(): Promise<number[]> {
  const { data } = await supabase.from('users_info').select('user_id');
  return (data ?? []).map((r: { user_id: number }) => r.user_id);
}

export async function countUsers(): Promise<number> {
  const { count } = await supabase
    .from('users_info')
    .select('*', { count: 'exact', head: true });
  return count ?? 0;
}

export async function deleteUser(userId: number): Promise<void> {
  await supabase.from('users_info').delete().eq('user_id', userId);
}

// ─── Broadcast helpers ────────────────────────────────────────────────────────

export async function createBroadcast(
  adminId: number,
  content: BroadcastContent,
  totalUsers: number
): Promise<number> {
  const { data } = await supabase
    .from('broadcast_queue')
    .insert({ admin_id: adminId, content, total_users: totalUsers })
    .select('id')
    .single();
  return data!.id;
}

export async function updateBroadcastStatus(
  id: number,
  status: string
): Promise<void> {
  await supabase.from('broadcast_queue').update({ status }).eq('id', id);
}

export async function updateBroadcastProgress(
  id: number,
  sentCount: number,
  failedCount: number,
  blockedCount: number
): Promise<void> {
  await supabase
    .from('broadcast_queue')
    .update({
      sent_count: sentCount,
      failed_count: failedCount,
      blocked_count: blockedCount,
    })
    .eq('id', id);
}

export async function getBroadcast(
  id: number
): Promise<BroadcastRow | undefined> {
  const { data } = await supabase
    .from('broadcast_queue')
    .select('*')
    .eq('id', id)
    .single();
  return data ?? undefined;
}

export async function getLastBroadcast(): Promise<BroadcastRow | undefined> {
  const { data } = await supabase
    .from('broadcast_queue')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();
  return data ?? undefined;
}

// ─── Analytics helpers ────────────────────────────────────────────────────────

export async function logMessage(
  userId: number,
  firstName: string | undefined,
  lastName: string | undefined,
  text: string | undefined,
  timeSent: string
): Promise<void> {
  try {
    await supabase.from('messages').insert({
      id: userId,
      name: firstName ?? '',
      surname: lastName ?? '',
      message: text ?? '',
      time_sent: timeSent,
    });
  } catch (e) {
    console.error('logMessage error:', e);
  }
}
