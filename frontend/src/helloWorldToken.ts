import { WERR_REVIEW_ACTIONS, WalletClient } from '@bsv/sdk'
import { createToken, queryTokens } from 'hello-tokens'

// Initialize the wallet client
const walletClient = new WalletClient('json-api', 'localhost')

/**
 * Creates a "Hello World" token using the helper from hello-tokens.
 *
 * @param message The message to embed in the token (e.g., "Hello Blockchain!")
 * @throws {Error} If token creation or submission fails
 */
export async function createAndSubmitToken(message: string): Promise<void> {
  console.log('[createAndSubmitToken] Creating token with message:', message)

  try {
    // Create the token - simple parameters
    await createToken(message, walletClient)

    console.log('[createAndSubmitToken] ✅ Token created and submitted successfully!')
  } catch (error: unknown) {
    if (error instanceof WERR_REVIEW_ACTIONS) {
      console.error('[createAndSubmitToken] ❌ Wallet Review Error:', {
        code: error.code,
        message: error.message,
        reviewActionResults: error.reviewActionResults,
        sendWithResults: error.sendWithResults,
        txid: error.txid,
        tx: error.tx,
        noSendChange: error.noSendChange
      })
    } else if (error instanceof Error) {
      console.error('[createAndSubmitToken] ❌ Error:', {
        message: error.message,
        name: error.name,
        stack: error.stack,
        error: error
      })
    } else {
      console.error('[createAndSubmitToken] ❌ Unknown error:', error)
    }
    
    throw error
  }
}

/**
 * Queries the overlay for Hello World tokens containing the given message.
 *
 * @param originalMessage The message originally embedded (used as the query string)
 * @returns {Promise<string>} The first matching Hello World message if found
 * @throws {Error} If no tokens are found
 */
export async function queryToken(originalMessage: string): Promise<string> {
  console.log('[queryToken] Querying tokens with message:', originalMessage)

  try {
    // Query tokens - use object with proper structure
    const results = await queryTokens({
      limit: 10,
      message: originalMessage
    })

    console.log('[queryToken] Query results:', results)

    if (!results || results.length === 0) {
      console.error('[queryToken] ❌ No tokens found')
      throw new Error('No Hello World tokens found')
    }

    const firstMessage = results[0].message
    console.log('[queryToken] ✅ Found token with message:', firstMessage)
    
    return firstMessage
  } catch (error) {
    console.error('[queryToken] ❌ Query failed:', error)
    throw error
  }
}