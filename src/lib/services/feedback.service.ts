import { z } from 'zod';
import { supabase } from '@/lib/db/supabase';

const feedbackSchema = z.object({
  projectId: z.string().uuid(),
  technicalSkill: z.number().min(1).max(10),
  clarity: z.number().min(1).max(10),
  originality: z.number().min(1).max(10),
  accuracy: z.number().min(1).max(10).optional(),
  evidence: z.string().min(3),
  suggestions: z.string().min(3),
  counterarguments: z.string().min(3),
  parentClaim: z.string().min(1)
});

export async function submitStructuredFeedback(userId: string, payload: unknown) {
  const input = feedbackSchema.parse(payload);

  const { data, error } = await supabase
    .from('feedback_entries')
    .insert({
      reviewer_id: userId,
      project_id: input.projectId,
      technical_skill: input.technicalSkill,
      clarity: input.clarity,
      originality: input.originality,
      accuracy: input.accuracy,
      evidence: input.evidence,
      suggestions: input.suggestions,
      counterarguments: input.counterarguments,
      parent_claim: input.parentClaim
    })
    .select('*')
    .single();

  if (error) throw error;
  return data;
}
