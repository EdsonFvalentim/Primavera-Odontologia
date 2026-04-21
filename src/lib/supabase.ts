import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || '';

let supabaseClient: SupabaseClient | null = null;
let lastUsedUrl = '';
let lastUsedKey = '';

export const getSupabase = (customUrl?: string, customKey?: string) => {
  let runtimeUrl = (customUrl || localStorage.getItem('supabase_url') || (import.meta as any).env.VITE_SUPABASE_URL || '').trim();
  let runtimeKey = (customKey || localStorage.getItem('supabase_anon_key') || (import.meta as any).env.VITE_SUPABASE_ANON_KEY || '').trim();

  if (!runtimeUrl || !runtimeKey) {
    return null;
  }
  
  // Limpeza robusta da URL
  let cleanUrl = runtimeUrl;
  if (cleanUrl.includes('/rest/v1')) {
    cleanUrl = cleanUrl.split('/rest/v1')[0];
  }
  // Remove barra final se existir
  cleanUrl = cleanUrl.replace(/\/$/, '');

  // Se as chaves mudaram, reseta o cliente
  if (cleanUrl !== lastUsedUrl || runtimeKey !== lastUsedKey) {
    supabaseClient = null;
    lastUsedUrl = cleanUrl;
    lastUsedKey = runtimeKey;
  }

  if (!supabaseClient) {
    supabaseClient = createClient(cleanUrl, runtimeKey);
  }
  
  return supabaseClient;
};

export const resetSupabaseClient = () => {
  supabaseClient = null;
};
