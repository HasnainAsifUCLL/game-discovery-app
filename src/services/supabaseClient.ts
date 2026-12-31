import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { authStorage } from './authStorage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabase =
  supabaseUrl !== undefined && supabaseKey !== undefined
    ? createClient(supabaseUrl, supabaseKey, {
        auth: { storage: authStorage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
      })
    : undefined;