'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function WelcomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Ravo</h1>
          <p className="text-muted-foreground text-lg">Your crypto. Your control.</p>
        </div>

        {/* Card Container */}
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          <p className="text-center text-foreground mb-8">
            Get started with your secure Web3 wallet in seconds.
          </p>

          {/* Buttons */}
          <div className="space-y-3 mb-8">
            <Link href="/create-wallet" className="block">
              <Button size="lg" className="w-full bg-primary hover:bg-blue-600 text-primary-foreground">
                Create New Wallet
              </Button>
            </Link>
            <Link href="/import-wallet" className="block">
              <Button
                size="lg"
                variant="outline"
                className="w-full border-border text-foreground hover:bg-card bg-transparent"
              >
                Import Existing Wallet
              </Button>
            </Link>
          </div>

          {/* Security Disclaimer */}
          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              Your private keys are stored securely on your device. Ravo never stores or transmits your keys.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
