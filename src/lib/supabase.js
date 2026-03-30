/**
 * ============================================================
 * SUPABASE SETUP — DirectTrade
 * ============================================================
 * 1. Go to https://supabase.com and create a new project
 * 2. In Supabase SQL Editor, run:
 *
 *    CREATE TABLE waitlist (
 *      id         uuid DEFAULT gen_random_uuid() PRIMARY KEY,
 *      email      text NOT NULL UNIQUE,
 *      role       text DEFAULT 'retailer',
 *      created_at timestamptz DEFAULT now()
 *    );
 *
 *    -- Enable RLS
 *    ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;
 *
 *    -- Allow anonymous inserts
 *    CREATE POLICY "Allow anon insert"
 *      ON waitlist FOR INSERT TO anon
 *      WITH CHECK (true);
 *
 * 3. Copy your project URL and anon key from:
 *    Supabase Dashboard → Project Settings → API
 *
 * 4. Create a .env file in the project root:
 *    VITE_SUPABASE_URL=https://your-project-id.supabase.co
 *    VITE_SUPABASE_ANON_KEY=your-anon-key-here
 *
 * 5. Restart the dev server: npm run dev
 * ============================================================
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = import.meta.env.VITE_SUPABASE_URL  || ''
const supabaseKey  = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// If env vars are missing, we export a mock client for demo mode
const isMock = !supabaseUrl || !supabaseKey

const mockClient = {
  from: () => ({
    insert: async () => {
      // Simulate a 600ms network delay in demo mode
      await new Promise(r => setTimeout(r, 600))
      return { error: null }
    },
  }),
}

export const supabase = isMock
  ? mockClient
  : createClient(supabaseUrl, supabaseKey)

export const isDemoMode = isMock
