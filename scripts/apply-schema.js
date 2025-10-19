#!/usr/bin/env node

/**
 * Script to apply the database schema migration via Supabase client
 */

import { createClient } from '@supabase/supabase-js';

// Configuration
const SUPABASE_URL = 'https://ebmiuqrdzzdliupgcqsy.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVibWl1cXJkenpkbGl1cGdjcXN5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MjkzNjI3NCwiZXhwIjoyMDY4NTEyMjc0fQ.Lq7E9V8R0q6J5ZQX-0oJd6z7x4Q0j2Y0F8k4j9k3m6I';

async function applySchema() {
  console.log('🔧 Applying database schema migration...');

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

  // SQL to add missing columns
  const sql = `
    ALTER TABLE public.deals
    ADD COLUMN IF NOT EXISTS token_offered_name TEXT,
    ADD COLUMN IF NOT EXISTS token_offered_symbol TEXT,
    ADD COLUMN IF NOT EXISTS token_offered_image TEXT,
    ADD COLUMN IF NOT EXISTS token_requested_name TEXT,
    ADD COLUMN IF NOT EXISTS token_requested_symbol TEXT,
    ADD COLUMN IF NOT EXISTS token_requested_image TEXT;

    CREATE INDEX IF NOT EXISTS idx_deals_token_offered_symbol ON public.deals(token_offered_symbol);
    CREATE INDEX IF NOT EXISTS idx_deals_token_requested_symbol ON public.deals(token_requested_symbol);
  `;

  try {
    // Execute SQL
    const { data, error } = await supabase.rpc('exec_sql', { sql_query: sql });

    if (error) {
      // Try direct SQL if RPC doesn't exist
      console.log('⚠️  RPC method not available, trying direct SQL...');

      // For Supabase, we can use the .from().select() with raw SQL
      // This is a limitation - in production you'd use the Supabase CLI or direct SQL execution
      console.log('\n❌ Cannot apply migration via client. Please run the SQL manually:');
      console.log('\n1. Go to your Supabase dashboard');
      console.log('2. Navigate to SQL Editor');
      console.log('3. Run the following SQL:');
      console.log('\n```sql');
      console.log(sql);
      console.log('```\n');

      return;
    }

    console.log('✅ Schema migration applied successfully!');

    // Verify columns exist
    const { data: columns, error: verifyError } = await supabase
      .from('information_schema.columns')
      .select('column_name')
      .eq('table_name', 'deals')
      .eq('table_schema', 'public')
      .like('column_name', '%token_%');

    if (verifyError) {
      console.warn('Could not verify columns:', verifyError);
    } else {
      console.log('\n📊 Token metadata columns now present:');
      columns.forEach(col => console.log(`  - ${col.column_name}`));
    }

  } catch (error) {
    console.error('❌ Failed to apply migration:', error);
    console.log('\nPlease apply the migration manually using apply-schema.sql');
  }
}

// Run the script
applySchema()
  .then(() => {
    console.log('\n✨ Migration process complete!');
    console.log('\nNext steps:');
    console.log('1. Restart your application');
    console.log('2. Test creating a new deal');
    console.log('3. Use the recovery script for the orphaned transaction');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Fatal error:', error);
    process.exit(1);
  });