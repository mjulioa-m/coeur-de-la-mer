import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://chjsnkpjaptlisheehlp.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNoanNua3BqYXB0bGlzaGVlaGxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1NjYyNzMsImV4cCI6MjA4MjE0MjI3M30.QrfKWmGnY-AQHIgbO1UzbwnLk7wh4M1pY8nY6fkHQjw';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

