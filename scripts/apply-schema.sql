-- SQL script to add missing token metadata columns
-- Run this directly in your Supabase SQL editor or via the API

-- Add token metadata columns to deals table
ALTER TABLE public.deals
ADD COLUMN IF NOT EXISTS token_offered_name TEXT,
ADD COLUMN IF NOT EXISTS token_offered_symbol TEXT,
ADD COLUMN IF NOT EXISTS token_offered_image TEXT,
ADD COLUMN IF NOT EXISTS token_requested_name TEXT,
ADD COLUMN IF NOT EXISTS token_requested_symbol TEXT,
ADD COLUMN IF NOT EXISTS token_requested_image TEXT;

-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_deals_token_offered_symbol ON public.deals(token_offered_symbol);
CREATE INDEX IF NOT EXISTS idx_deals_token_requested_symbol ON public.deals(token_requested_symbol);

-- Verify columns were added
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'deals'
  AND table_schema = 'public'
  AND column_name LIKE '%token_%'
ORDER BY column_name;