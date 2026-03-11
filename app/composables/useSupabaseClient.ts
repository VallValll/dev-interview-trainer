import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const useSupabaseClient = () => {
  const config = useRuntimeConfig();
  const supabaseUrl = config.public.supabaseUrl;
  const supabaseAnonKey = config.public.supabaseAnonKey;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Supabase env vars are missing. Set SUPABASE_URL and SUPABASE_ANON_KEY.');
  }

  const clientState = useState<SupabaseClient>('supabase-client', () =>
    createClient(supabaseUrl, supabaseAnonKey)
  );

  return clientState.value;
};
