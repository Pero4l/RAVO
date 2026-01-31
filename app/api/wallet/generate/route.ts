import { NextResponse } from 'next/server'
import { generateWallet } from '@/lib/wallet-utils'

export async function POST() {
  try {
    console.log('[v0] Starting wallet generation')
    const wallet = generateWallet()
    console.log('[v0] Wallet generated successfully:', wallet.address)
    return NextResponse.json(wallet)
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    const errorStack = error instanceof Error ? error.stack : ''
    console.error('[v0] Wallet generation error:', errorMessage)
    console.error('[v0] Stack trace:', errorStack)
    return NextResponse.json(
      { error: 'Failed to generate wallet', details: errorMessage },
      { status: 500 }
    )
  }
}
