import { Connection, PublicKey } from '@solana/web3.js';
import { Program, AnchorProvider, BN } from '@coral-xyz/anchor';
import { MEMEOTC_CONFIG } from '@/contracts/config';
import { useDatabase } from '@/hooks/useDatabase';
import IDL from '@/contracts/memeotc_contract.json';
import { getTokenBySymbol } from '@/contracts/tokens';

interface RecoveryParams {
  transactionSignature: string;
  connection: Connection;
}

/**
 * Recovers a deal that was created on-chain but failed to save to the database
 */
export const recoverDeal = async ({ transactionSignature, connection }: RecoveryParams) => {
  try {
    console.log('Recovering deal for transaction:', transactionSignature);

    // Get transaction details
    const tx = await connection.getTransaction(transactionSignature, {
      commitment: 'confirmed',
      maxSupportedTransactionVersion: 0
    });

    if (!tx) {
      throw new Error('Transaction not found');
    }

    // Find the createListing instruction
    const createListingInstruction = tx.transaction.message.instructions.find(
      (ix) => ix.programId.equals(MEMEOTC_CONFIG.programId)
    );

    if (!createListingInstruction) {
      throw new Error('CreateListing instruction not found in transaction');
    }

    // Parse the instruction data to extract parameters
    // This is a simplified approach - in practice you'd need to decode the instruction properly
    // For now, we'll fetch the listing account data directly

    // Get the listing PDA from the transaction accounts
    const listingAccount = tx.transaction.message.accountKeys.find((key, index) => {
      // The listing account is typically the first account after program ID
      return index > 0 && key.equals(MEMEOTC_CONFIG.programId) === false;
    });

    if (!listingAccount) {
      throw new Error('Could not find listing account in transaction');
    }

    // Create a read-only provider to fetch the listing data
    const provider = new AnchorProvider(connection, {} as any, { commitment: 'confirmed' });
    const program = new Program(IDL as any, provider);

    // Fetch the listing data from on-chain
    const listingData = await (program.account as any).listing.fetch(listingAccount);

    // Extract deal information from listing
    const dealId = listingData.listingNonce.toNumber();
    const makerAddress = listingData.seller.toString();
    const tokenMintOffered = listingData.tokenMint.toString();
    const amountOffered = listingData.tokenAmount.toString();
    const amountRequested = listingData.totalPrice.toString();
    const createdAt = listingData.createdAt.toNumber();
    const durationHours = listingData.durationHours.toNumber();

    // Get SOL token info
    const solToken = getTokenBySymbol('SOL');
    if (!solToken) {
      throw new Error('SOL token not configured');
    }

    // Calculate expiry timestamp
    const expiryTimestamp = createdAt + (durationHours * 3600);

    // Initialize database connection
    const database = useDatabase();

    // Check if deal already exists
    const existingDeal = await database.getDealById(dealId);
    if (existingDeal) {
      console.log('Deal already exists in database:', dealId);
      return existingDeal;
    }

    // Create the deal in database with minimal info
    const recoveredDeal = await database.createDeal({
      dealId,
      makerAddress,
      tokenMintOffered,
      amountOffered: parseInt(amountOffered),
      amountOfferedDisplay: parseInt(amountOffered) / 1e9, // Default to 9 decimals
      tokenMintRequested: solToken.mint,
      amountRequested: parseInt(amountRequested),
      amountRequestedDisplay: parseInt(amountRequested) / 1e9,
      tokenRequestedName: solToken.name,
      tokenRequestedSymbol: solToken.symbol,
      tokenRequestedImage: solToken.logoURI,
      expiryTimestamp,
      platformFee: 0
    });

    // Log the recovery transaction
    await database.logTransaction({
      dealId,
      transactionType: 'create',
      userAddress: makerAddress,
      transactionSignature,
      status: 'confirmed'
    });

    // Update the deal with blockchain sync info
    await database.updateDealWithTransaction(dealId, transactionSignature, true);

    console.log('Successfully recovered deal:', dealId);
    return recoveredDeal;

  } catch (error) {
    console.error('Failed to recover deal:', error);
    throw error;
  }
};

/**
 * Batch recover multiple deals
 */
export const batchRecoverDeals = async (
  transactionSignatures: string[],
  connection: Connection
) => {
  const results = [];

  for (const signature of transactionSignatures) {
    try {
      const recovered = await recoverDeal({ transactionSignature: signature, connection });
      results.push({ signature, success: true, deal: recovered });
    } catch (error) {
      results.push({ signature, success: false, error: error instanceof Error ? error.message : String(error) });
    }
  }

  return results;
};