import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types.ts'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * The Supabase client, or null when .env.local is not filled in yet.
 * The app still renders without it so screens can be worked on offline.
 */
export const supabase = url && anonKey ? createClient<Database>(url, anonKey) : null
