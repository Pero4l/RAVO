'use client'

import { useContext, useState, useEffect } from 'react'
import Link from 'next/link'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, ExternalLink, TrendingUp, TrendingDown, CheckCircle2, XCircle, Clock } from 'lucide-react'
import { WalletContext } from '@/lib/wallet-context'
import { formatAddress, formatDate } from '@/lib/wallet-utils'

export default function TransactionsPage() {
  const context = useContext(WalletContext)
  const [transactions, setTransactions] = useState([])
  const [transactionsLoading, setTransactionsLoading] = useState(true)
  const currentNetwork = { currency: 'ETH' } // Assuming currentNetwork is defined here for demonstration purposes

  useEffect(() => {
    setTimeout(() => {
      setTransactions([
        {
          id: 5,
          type: 'received',
          amount: '0.1 ETH',
          from: '0x1234...abcd',
          date: '3 days ago',
          status: 'success',
          hash: '0xabcdef...',
          timestamp: 'Jan 20, 2024 1:00 PM',
        },
        {
          id: 6,
          type: 'sent',
          amount: '0.05 ETH',
          to: '0xabcdef...1234',
          date: '2 days ago',
          status: 'pending',
          hash: '0xopq987...',
          timestamp: 'Jan 22, 2024 3:45 PM',
        },
      ])
      setTransactionsLoading(false)
    }, 2000)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Header Bar */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="hover:bg-input text-foreground">
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Transaction History</h1>
            <p className="text-muted-foreground text-sm">{transactions.length} transactions</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {transactionsLoading ? (
          <Card className="bg-card border-border p-8">
            <p className="text-muted-foreground text-center">Loading transactions...</p>
          </Card>
        ) : transactions.length === 0 ? (
          <Card className="bg-card border-border p-8">
            <p className="text-muted-foreground text-center">No transactions found</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {transactions.map((tx) => (
              <Link key={tx.hash} href={`/transactions/${tx.hash}`}>
                <Card className="bg-card border-border p-4 hover:border-primary transition cursor-pointer group">
                  <div className="flex items-center justify-between">
                    {/* Left Side */}
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                          tx.type === 'received'
                            ? 'bg-success/20 text-success'
                            : 'bg-primary/20 text-primary'
                        }`}
                      >
                        {tx.type === 'received' ? (
                          <TrendingDown size={20} />
                        ) : (
                          <TrendingUp size={20} />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-foreground font-medium">
                            {tx.type === 'received' ? 'Received' : 'Sent'}
                          </p>
                          {tx.status === 'success' && (
                            <CheckCircle2 size={14} className="text-success flex-shrink-0" />
                          )}
                          {tx.status === 'failed' && (
                            <XCircle size={14} className="text-destructive flex-shrink-0" />
                          )}
                          {tx.status === 'pending' && (
                            <Clock size={14} className="text-muted-foreground flex-shrink-0 animate-spin" />
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm truncate">
                          {tx.type === 'received' ? formatAddress(tx.from) : formatAddress(tx.to)}
                        </p>
                        <p className="text-xs text-muted-foreground">{formatDate(tx.timestamp)}</p>
                      </div>
                    </div>

                    {/* Right Side */}
                    <div className="text-right ml-4 flex-shrink-0">
                      <p className="font-semibold text-lg">
                        {tx.type === 'received' ? '+' : '-'}{parseFloat(tx.amount).toFixed(4)} {currentNetwork.currency}
                      </p>
                      <ExternalLink size={14} className="text-muted-foreground mt-1 ml-auto" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
