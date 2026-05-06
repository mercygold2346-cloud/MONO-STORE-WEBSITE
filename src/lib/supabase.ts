import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;

function getSupabaseEnv() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const key = serviceRoleKey || anonKey;
  const url = rawUrl
    ? rawUrl
        .replace(/\/rest\/v1\/?$/i, "")
        .replace(/\/+$/, "")
    : rawUrl;
  return { url, key };
}

export function getSupabaseServerClient() {
  if (cachedClient) {
    return cachedClient;
  }

  const { url, key } = getSupabaseEnv();
  if (!url || !key) {
    return null;
  }

  cachedClient = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cachedClient;
}
