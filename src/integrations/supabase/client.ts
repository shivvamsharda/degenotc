
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qmlvqaadgqlumqkfjlwo.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFtbHZxYWFkZ3FsdW1xa2ZqbHdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MTE5NzgsImV4cCI6MjA3NjM4Nzk3OH0.8tRA0kBNG6hZxRjzDRKZ-MMxzvdHHFjmH1k8p0SVF5M'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
