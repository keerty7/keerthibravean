import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'https://esm.sh/zod@3.25.76';

const respond = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const schema = z.object({ access_key: z.literal('a84b79e1d02f4c83b70536f9eac821d6'), name: z.string().trim().min(2).max(200) });

// Intentionally public exact-name lookup, linked only from the reception QR.
// Admin writes remain protected by authentication and database role policies.
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return respond({ error: 'method_not_allowed' }, 405);
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return respond({ error: 'invalid_request' }, 400);
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) return respond({ error: 'unavailable' }, 503);
    const admin = createClient(url, key);
    const normalized = parsed.data.name.replace(/\s+/g, ' ').toLocaleLowerCase('en-GB');
    // Exact full-name match, or match on the first name / a nickname-style
    // prefix (from 3 characters) so guests don't need their full name.
    const { data, error } = await admin.from('reception_seating').select('guest_name, table_number, normalized_name');
    if (error) return respond({ error: 'unavailable' }, 503);
    const matches = (data || [])
      .filter(row => {
        const firstName = (row.normalized_name || '').split(' ')[0];
        return row.normalized_name === normalized
          || firstName === normalized
          || (normalized.length >= 3 && firstName.startsWith(normalized));
      })
      .sort((a, b) => Number(b.normalized_name === normalized) - Number(a.normalized_name === normalized))
      .slice(0, 10)
      .map(({ guest_name, table_number }) => ({ guest_name, table_number }));
    if (!matches.length) return respond({ status: 'not_found', matches: [] });
    return respond({ status: 'found', matches });
  } catch {
    return respond({ error: 'invalid_request' }, 400);
  }
});