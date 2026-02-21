import { supabase } from '@/lib/db/supabase';

export function subscribeToStudioAutosave(sessionId: string, onPayload: (payload: unknown) => void) {
  return supabase
    .channel(`studio:${sessionId}`)
    .on('broadcast', { event: 'autosave' }, (payload) => onPayload(payload))
    .subscribe();
}
