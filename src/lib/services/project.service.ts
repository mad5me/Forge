import { supabase } from '@/lib/db/supabase';
import { canPublish, getCooldownRemaining } from '@/lib/services/slow-posting.service';
import type { ProjectInput } from '@/types/domain';

export async function createProjectDraft(userId: string, payload: ProjectInput) {
  const { data, error } = await supabase
    .from('projects')
    .insert({
      ...payload,
      user_id: userId,
      status: 'draft',
      immutable_hash: crypto.randomUUID()
    })
    .select('*')
    .single();

  if (error) throw error;
  return data;
}

export async function publishLockedProject(userId: string, projectId: string) {
  const { data: latest } = await supabase
    .from('projects')
    .select('published_at')
    .eq('user_id', userId)
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!canPublish(latest?.published_at)) {
    return {
      ok: false,
      reason: 'cooldown',
      remainingMs: getCooldownRemaining(latest?.published_at)
    };
  }

  const { error } = await supabase
    .from('projects')
    .update({ status: 'published', published_at: new Date().toISOString(), locked_at: new Date().toISOString() })
    .eq('id', projectId)
    .eq('user_id', userId)
    .eq('status', 'locked');

  if (error) throw error;
  return { ok: true };
}
