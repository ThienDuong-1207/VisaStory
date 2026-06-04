import { createClient } from '@supabase/supabase-js';

// Server-side client with service role key — bypasses RLS
// ONLY use in API routes and server components, never expose to browser
export function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  if (!url || !serviceKey) {
    throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable');
  }

  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export type { Order, OrderDocument, OrderStatusHistory, OrderStatus } from './orders';
