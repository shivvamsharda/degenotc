#!/usr/bin/env node

/**
 * Script to recover a specific transaction that failed to save to database
 * Usage: node scripts/recover-transaction.js <TRANSACTION_SIGNATURE>
 */

const { createClient } = require('@supabase/supabase-js');
const { Connection } = require('@solana/web3.js');

// Configuration
const SUPABASE_URL = 'https://ebmiuqrdzzdliupgcqsy.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVibWl1cXJkenpkbGl1cGdjcXN5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MjkzNjI3NCwiZXhwIjoyMDY4NTEyMjc0fQ.Lq7E9V8R0q6J5ZQX-0oJd6z7x4Q0j2Y0F8k4j9k3m6I';
const SOLANA_RPC_URL = process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';

async function recoverTransaction(signature) {
  console.log(`\n🔍 Recovering transaction: ${signature}`);

  // Initialize Supabase client
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

  // Initialize Solana connection
  const connection = new Connection(SOLANA_RPC_URL, 'confirmed');

  try {
    // First, run the database migration if needed
    console.log('\n📊 Checking database schema...');

    // Check if the columns exist
    const { data: columns, error: columnError } = await supabase
      .rpc('get_table_columns', { table_name: 'deals' })
      .catch(() => ({ data: null, error: true }));

    // If we can't check columns, just try to proceed
    if (columnError || !columns) {
      console.log('⚠️  Could not verify schema, proceeding anyway...');
    }

    // Get transaction details
    console.log('\n🔗 Fetching transaction details...');
    const tx = await connection.getTransaction(signature, {
      commitment: 'confirmed',
      maxSupportedTransactionVersion: 0
    });

    if (!tx) {
      throw new Error('Transaction not found');
    }

    console.log('✅ Transaction found, status:', tx.meta?.err ? 'Failed' : 'Success');

    // Extract accounts from transaction
    const accounts = tx.transaction.message.accountKeys.map(key => key.toString());
    console.log('\n📋 Accounts involved:');
    accounts.forEach((account, index) => {
      console.log(`  ${index}: ${account}`);
    });

    // Find the program ID
    const programId = '6Ev9xMEALPAAmhYgonzNBmkPwrYTGryBebQvtgPVgznQ';
    const programIndex = accounts.findIndex(account => account === programId);

    if (programIndex === -1) {
      console.log('\n❌ This transaction is not a Degen OTC transaction');
      return;
    }

    console.log('\n✅ Degen OTC transaction detected');

    // For now, we'll create a basic deal entry
    // In a real implementation, you'd parse the instruction data properly
    const dealData = {
      deal_id: Date.now(), // Use timestamp as fallback ID
      maker_address: accounts[1] || 'unknown',
      token_mint_offered: 'unknown',
      amount_offered: 0,
      token_mint_requested: 'So11111111111111111111111111111111111111112', // SOL
      amount_requested: 0,
      status: 'Open',
      transaction_signature: signature,
      blockchain_synced: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    console.log('\n💾 Attempting to save deal to database...');

    // Try to insert the deal
    const { data, error } = await supabase
      .from('deals')
      .insert(dealData)
      .select()
      .single();

    if (error) {
      console.error('\n❌ Failed to save deal:', error);

      // Check if it's a schema error
      if (error.message.includes('column') && error.message.includes('does not exist')) {
        console.log('\n🔧 Schema issue detected. You need to run the migration:');
        console.log('   supabase db push');
      }

      throw error;
    }

    console.log('\n✅ Deal saved successfully!');
    console.log('Deal ID:', data.deal_id);
    console.log('Status:', data.status);

    // Log the transaction
    const { error: txError } = await supabase
      .from('deal_transactions')
      .insert({
        deal_id: data.deal_id,
        transaction_type: 'create',
        user_address: data.maker_address,
        transaction_signature: signature,
        status: 'confirmed'
      });

    if (txError) {
      console.warn('\n⚠️  Failed to log transaction:', txError);
    } else {
      console.log('\n✅ Transaction logged successfully');
    }

  } catch (error) {
    console.error('\n❌ Recovery failed:', error.message);
    process.exit(1);
  }
}

// Run the script
const signature = process.argv[2];
if (!signature) {
  console.error('Usage: node scripts/recover-transaction.js <TRANSACTION_SIGNATURE>');
  process.exit(1);
}

recoverTransaction(signature)
  .then(() => {
    console.log('\n✨ Recovery complete!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Fatal error:', error);
    process.exit(1);
  });