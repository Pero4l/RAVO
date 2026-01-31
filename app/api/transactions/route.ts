import { NextRequest, NextResponse } from 'next/server'
import { ethers } from 'ethers'
import { NETWORKS } from '@/lib/networks'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const address = searchParams.get('address')
  const networkId = searchParams.get('network') || 'ethereum'

  if (!address || !ethers.isAddress(address)) {
    return NextResponse.json(
      { error: 'Invalid address' },
      { status: 400 }
    )
  }

  const network = NETWORKS[networkId]
  if (!network) {
    return NextResponse.json(
      { error: 'Invalid network' },
      { status: 400 }
    )
  }

  try {
    const provider = new ethers.JsonRpcProvider(network.rpcUrl)
    
    // Get transaction history from block explorer API
    // For this demo, we'll fetch the last 100 blocks and filter transactions
    const currentBlock = await provider.getBlockNumber()
    const transactions = []

    // Fetch transactions from the last 50 blocks
    const blocksToCheck = Math.min(50, currentBlock)
    
    for (let i = currentBlock; i > currentBlock - blocksToCheck; i--) {
      try {
        const block = await provider.getBlock(i)
        if (!block) continue

        for (const txHash of block.transactions) {
          try {
            const tx = await provider.getTransaction(txHash)
            const receipt = await provider.getTransactionReceipt(txHash)
            
            if (!tx) continue

            // Include transactions where address is sender or receiver
            if (
              tx.from?.toLowerCase() === address.toLowerCase() ||
              tx.to?.toLowerCase() === address.toLowerCase()
            ) {
              transactions.push({
                hash: tx.hash,
                from: tx.from || 'Unknown',
                to: tx.to || 'Contract Deployment',
                value: ethers.formatEther(tx.value),
                gasUsed: receipt?.gasUsed ? receipt.gasUsed.toString() : undefined,
                gasPrice: tx.gasPrice ? ethers.formatUnits(tx.gasPrice, 'gwei') : undefined,
                blockNumber: tx.blockNumber,
                timestamp: block.timestamp,
                status: receipt?.status === 1 ? 'success' : receipt?.status === 0 ? 'failed' : 'pending',
                type: tx.from?.toLowerCase() === address.toLowerCase() ? 'sent' : 'received',
              })
            }
          } catch (error) {
            console.error(`Error processing transaction ${txHash}:`, error)
            continue
          }
        }
      } catch (error) {
        console.error(`Error processing block ${i}:`, error)
        continue
      }
    }

    // Sort by timestamp descending
    transactions.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))

    return NextResponse.json({ transactions: transactions.slice(0, 50) })
  } catch (error) {
    console.error('Error fetching transactions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch transactions', transactions: [] },
      { status: 500 }
    )
  }
}
