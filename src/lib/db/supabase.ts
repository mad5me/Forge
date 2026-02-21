import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnon) {
  // Kept non-throwing for local static analysis and CI docs builds.
  console.warn('Supabase env vars are missing. API routes requiring DB will fail at runtime.');
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnon ?? '');
