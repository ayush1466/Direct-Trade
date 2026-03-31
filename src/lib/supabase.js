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
const MOCK_AUTH_KEY = 'directtrade-mock-auth-user'

// If env vars are missing, we export a mock client for demo mode
const isMock = !supabaseUrl || !supabaseKey

const getMockUser = () => {
  if (typeof window === 'undefined') return null

  const savedUser = window.localStorage.getItem(MOCK_AUTH_KEY)
  if (!savedUser) return null

  try {
    return JSON.parse(savedUser)
  } catch {
    window.localStorage.removeItem(MOCK_AUTH_KEY)
    return null
  }
}

const saveMockUser = (user) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(MOCK_AUTH_KEY, JSON.stringify(user))
}

const clearMockUser = () => {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(MOCK_AUTH_KEY)
}

const mockAuthSubscribers = new Set()

const emitMockAuthChange = (event, session) => {
  mockAuthSubscribers.forEach((callback) => callback(event, session))
}

const makeMockSession = (user) => user
  ? { user }
  : null

const mockClient = {
  from: () => ({
    insert: async () => {
      // Simulate a 600ms network delay in demo mode
      await new Promise(r => setTimeout(r, 600))
      return { error: null }
    },
  }),
  auth: {
    getSession: async () => {
      const user = getMockUser()
      return { data: { session: makeMockSession(user) }, error: null }
    },
    onAuthStateChange: (callback) => {
      mockAuthSubscribers.add(callback)
      return {
        data: {
          subscription: {
            unsubscribe: () => mockAuthSubscribers.delete(callback),
          },
        },
      }
    },
    signInWithPassword: async ({ email, password }) => {
      await new Promise(r => setTimeout(r, 400))

      if (!email || !password) {
        return { data: { session: null, user: null }, error: { message: 'Email and password are required.' } }
      }

      const user = {
        id: 'mock-user',
        email,
        user_metadata: {
          store_name: 'Demo Store',
          role: 'retailer',
        },
      }

      saveMockUser(user)
      const session = makeMockSession(user)
      emitMockAuthChange('SIGNED_IN', session)
      return { data: { session, user }, error: null }
    },
    signUp: async ({ email, password, options }) => {
      await new Promise(r => setTimeout(r, 400))

      if (!email || !password) {
        return { data: { session: null, user: null }, error: { message: 'Email and password are required.' } }
      }

      const user = {
        id: 'mock-user',
        email,
        user_metadata: options?.data || {},
      }

      saveMockUser(user)
      const session = makeMockSession(user)
      emitMockAuthChange('SIGNED_IN', session)
      return { data: { session, user }, error: null }
    },
    updateUser: async ({ data }) => {
      await new Promise(r => setTimeout(r, 300))

      const currentUser = getMockUser()
      if (!currentUser) {
        return { data: { user: null }, error: { message: 'No active mock user.' } }
      }

      const nextUser = {
        ...currentUser,
        user_metadata: {
          ...currentUser.user_metadata,
          ...data,
        },
      }

      saveMockUser(nextUser)
      const session = makeMockSession(nextUser)
      emitMockAuthChange('USER_UPDATED', session)
      return { data: { user: nextUser }, error: null }
    },
    signOut: async () => {
      await new Promise(r => setTimeout(r, 200))
      clearMockUser()
      emitMockAuthChange('SIGNED_OUT', null)
      return { error: null }
    },
  },
}

export const supabase = isMock
  ? mockClient
  : createClient(supabaseUrl, supabaseKey)

export const isDemoMode = isMock
