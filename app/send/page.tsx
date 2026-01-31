'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, ChevronDown, AlertCircle } from 'lucide-react'

export default function SendPage() {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [gasPrice, setGasPrice] = useState('standard')
  const [errors, setErrors] = useState<{ recipient?: string; amount?: string }>({})

  const estimatedFee = '0.001 ETH'
  const totalAmount = amount ? (parseFloat(amount) + 0.001).toFixed(3) : '0.000'

  const handleValidate = () => {
    const newErrors: { recipient?: string; amount?: string } = {}

    if (!recipient) {
      newErrors.recipient = 'Recipient address is required'
    } else if (!recipient.match(/^0x[a-fA-F0-9]{40}$/)) {
      newErrors.recipient = 'Invalid Ethereum address'
    }

    if (!amount) {
      newErrors.amount = 'Amount is required'
    } else if (parseFloat(amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0'
    } else if (parseFloat(amount) > 2.15) {
      newErrors.amount = 'Insufficient balance'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const isValid = recipient && amount && handleValidate()

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="hover:bg-input text-foreground">
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Send</h1>
            <p className="text-muted-foreground text-sm">Send crypto to another wallet</p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          {/* Recipient Input */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-2 block">Recipient Address</label>
            <Input
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className={`bg-input border-border text-foreground ${errors.recipient ? 'border-destructive' : ''}`}
            />
            {errors.recipient && (
              <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.recipient}
              </p>
            )}
          </div>

          {/* Amount Input */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-2 block">Amount (ETH)</label>
            <div className="relative">
              <Input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.001"
                className={`bg-input border-border text-foreground ${errors.amount ? 'border-destructive' : ''}`}
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-blue-400 text-xs font-medium transition">
                Max
              </button>
            </div>
            {errors.amount && (
              <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.amount}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-1">
              Balance: 2.15 ETH
            </p>
          </div>

          {/* Gas Fee Info */}
          <div className="mb-6 p-3 bg-input rounded-lg border border-border">
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm text-foreground">Network Fee</p>
              <p className="text-sm font-medium text-foreground">{estimatedFee}</p>
            </div>
            <p className="text-xs text-muted-foreground">≈ $2.05 USD</p>
          </div>

          {/* Total Amount */}
          <div className="mb-6 p-4 bg-background border border-border rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
            <p className="text-2xl font-bold text-foreground">{totalAmount} ETH</p>
          </div>

          {/* Advanced Options */}
          <div className="mb-6">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full flex items-center justify-between text-sm font-medium text-primary hover:text-blue-400 transition"
            >
              Advanced Options
              <ChevronDown size={16} className={`transition ${showAdvanced ? 'rotate-180' : ''}`} />
            </button>

            {showAdvanced && (
              <div className="mt-4 pt-4 border-t border-border">
                <label className="text-sm font-medium text-foreground mb-2 block">Gas Price</label>
                <div className="space-y-2">
                  {['slow', 'standard', 'fast'].map((speed) => (
                    <label key={speed} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gasPrice"
                        value={speed}
                        checked={gasPrice === speed}
                        onChange={() => setGasPrice(speed)}
                        className="accent-primary"
                      />
                      <span className="text-sm text-foreground capitalize">{speed} ({['10', '20', '30'][['slow', 'standard', 'fast'].indexOf(speed)]} Gwei)</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Send Button */}
          <Button
            size="lg"
            className="w-full bg-primary hover:bg-blue-600 text-primary-foreground disabled:opacity-50 mb-3"
            disabled={!isValid}
            onClick={handleValidate}
          >
            Review & Confirm
          </Button>

          {/* Back Link */}
          <Link href="/dashboard" className="block">
            <Button variant="outline" className="w-full border-border text-foreground hover:bg-input bg-transparent">
              Cancel
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
