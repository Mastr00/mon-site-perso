import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Lazy init — on ne crée pas les clients au chargement du module pour que
// `next build` puisse analyser les pages même si les variables d'env ne sont
// pas encore définies sur l'environnement de build.

function getUrl(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error('NEXT_PUBLIC_SUPABASE_URL is missing');
  return url;
}

let anonClient: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (anonClient) return anonClient;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) throw new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY is missing');
  anonClient = createClient(getUrl(), key);
  return anonClient;
}

// Client "admin" (service_role) — bypass RLS. À utiliser UNIQUEMENT côté serveur.
export function createAdminClient(): SupabaseClient {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is missing');
  }
  return createClient(getUrl(), serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
