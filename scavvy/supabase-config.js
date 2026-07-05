/* ============================================================================
   Scavvy · Supabase "secret vault"
   ----------------------------------------------------------------------------
   Paste your TWO keys below, save, then reload index.html.
   Until both are filled in, Scavvy runs in LOCAL DEMO mode (photos live only
   in your browser, gallery shows just your own shots).

   WHERE TO GET THE KEYS
   ---------------------
   1. Go to https://supabase.com  →  create a project (any name / region).
   2. In your project, open  Project Settings (the gear icon)  →  "API".
   3. Copy these two values:

        • Project URL        → paste into SUPABASE_URL
                               (looks like  https://abcdefgh.supabase.co )

        • Project API keys → "anon"  "public"  → paste into SUPABASE_ANON_KEY
                               (a long string starting with  eyJ...  )
                               ↳ the "anon public" key is SAFE to ship in the
                                 browser. It only allows what your RLS policies
                                 permit.

   ⚠️  NEVER paste the "service_role" secret key here — that one bypasses all
       security and must stay on a server only.

   ONE-TIME DATABASE SETUP (run in Supabase → SQL Editor, then click RUN)
   ----------------------------------------------------------------------
   -- 1) table that stores every photo "capture"
   create table if not exists public.captures (
     id         uuid primary key default gen_random_uuid(),
     created_at timestamptz     default now(),
     room       text,
     player     text,
     avatar     text,
     task       text,
     points     int,
     image_url  text
   );
   alter table public.captures enable row level security;

   -- 2) let anyone in the room read + add captures (fine for a party prototype)
   create policy "read captures"   on public.captures for select using (true);
   create policy "insert captures" on public.captures for insert with check (true);

   STORAGE SETUP (Supabase → Storage)
   ----------------------------------
   • Click "New bucket", name it exactly:  photos
   • Toggle it PUBLIC (so uploaded photos have a viewable URL).
   That's it — the app uploads to this bucket automatically.
   ============================================================================ */

window.SCAVVY_CONFIG = {
  // 1) Project URL  →  Settings → API → "Project URL"
  SUPABASE_URL: "https://cywbidimhgihxzwzucfq.supabase.co",

  // 2) anon/publishable key  →  Settings → API → "Project API keys"
  SUPABASE_ANON_KEY: "sb_publishable_Yx_ir_8mRKLw0EXanGWKaw_7x0uq1dk",

  // --- optional, leave as-is unless you renamed things ---
  BUCKET: "photos", // public Storage bucket name
  TABLE: "captures", // table name from the SQL above
  ROOM: "PARK-7F3K", // which room's photos the gallery shows
};
