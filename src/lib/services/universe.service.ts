import { supabase } from '@/lib/db/supabase';

export async function getCurrentUniverseCycle() {
  const { data, error } = await supabase
    .from('universe_cycles')
    .select('*, timeline_nodes(*)')
    .order('start_date', { ascending: false })
    .limit(1)
    .single();

  if (error) throw error;
  return data;
}

export async function submitUniverseContribution(userId: string, cycleId: string, timelineNodeId: string, contentUrl: string) {
  const { data, error } = await supabase
    .from('universe_contributions')
    .insert({
      user_id: userId,
      cycle_id: cycleId,
      timeline_node_id: timelineNodeId,
      content_url: contentUrl
    })
    .select('*')
    .single();

  if (error) throw error;
  return data;
}
