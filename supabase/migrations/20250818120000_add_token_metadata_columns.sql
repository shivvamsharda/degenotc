-- Add token metadata columns to deals table
-- These columns store display information for tokens

ALTER TABLE public.deals
ADD COLUMN token_offered_name TEXT,
ADD COLUMN token_offered_symbol TEXT,
ADD COLUMN token_offered_image TEXT,
ADD COLUMN token_requested_name TEXT,
ADD COLUMN token_requested_symbol TEXT,
ADD COLUMN token_requested_image TEXT;

-- Add indexes for commonly queried token columns
CREATE INDEX IF NOT EXISTS idx_deals_token_offered_symbol ON public.deals(token_offered_symbol);
CREATE INDEX IF NOT EXISTS idx_deals_token_requested_symbol ON public.deals(token_requested_symbol);