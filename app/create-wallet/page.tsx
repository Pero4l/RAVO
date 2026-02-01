'use client'

import { useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Copy, Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { WalletContext } from '@/lib/wallet-context'
import { ethers } from "ethers";

export default function CreateWalletPage() {
  const router = useRouter()
  const context = useContext(WalletContext)
  const [showPhrase, setShowPhrase] = useState(false)
  const [copied, setCopied] = useState(false)
  const [tempMnemonic, setTempMnemonic] = useState<string | null>(null)
  const [step, setStep] = useState<'display' | 'set-password'>('display')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [loading, setLoading] = useState(true)

  // Generate mnemonic on first render if not already done
  useEffect(() => {
    const generateMnemonic = async () => {
      try {
        setLoading(true)
        const wallet = ethers.Wallet.createRandom();

        const data = {
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic: wallet.mnemonic?.phrase,
  };
        if (data.mnemonic) {
          setTempMnemonic(data.mnemonic)
        }
      } catch (error) {
        console.error('Error generating wallet:', error)
        setPasswordError('Failed to generate wallet')
      } finally {
        setLoading(false)
      }
    }
    generateMnemonic()
  }, [])

 


  if (!context) {
    return <div>Loading...</div>
  }

  const handleCopy = () => {
    if (tempMnemonic) {
      navigator.clipboard.writeText(tempMnemonic)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleNext = () => {
    setStep('set-password')
  }

  const handleCreateWallet = async () => {
    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters')
      return
    }

    try {
      await context.createWallet(password)
      router.push('/dashboard')
    } catch (error) {
      setPasswordError('Failed to create wallet')
    }
  }

  const phraseArray = tempMnemonic?.split(' ') || []

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Back Button */}
        <Link href="/" className="mb-4 inline-flex">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <ArrowLeft size={16} className="mr-2" />
            Back
          </Button>
        </Link>

        {step === 'display' ? (
          <div>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Your Recovery Phrase</h1>
              <p className="text-muted-foreground">
                Write down these 12 words in order. Store them safely offline.
              </p>
            </div>

            {/* Card */}
            <div className="bg-card border border-border rounded-lg p-8 shadow-lg space-y-6">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                  <p className="text-muted-foreground">Generating your wallet...</p>
                </div>
              ) : (
                <div>
                  {/* Toggle */}
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-foreground">Recovery Phrase</h2>
                    <button
                      onClick={() => setShowPhrase(!showPhrase)}
                      className="flex items-center gap-2 text-primary hover:text-blue-400 transition"
                    >
                      {showPhrase ? (
                        <>
                          <EyeOff size={18} />
                          <span className="text-sm">Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye size={18} />
                          <span className="text-sm">Show</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Recovery Phrase Grid */}
                  <div className="bg-background rounded-lg p-6 border border-border">
                    {showPhrase ? (
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                        {phraseArray.map((word, index) => (
                          <div
                            key={index}
                            className="bg-card border border-border rounded px-3 py-2 text-center"
                          >
                            <div className="text-xs text-muted-foreground mb-1">{index + 1}</div>
                            <div className="text-sm font-medium text-foreground">{word}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                        {Array(12).fill(null).map((_, index) => (
                          <div
                            key={index}
                            className="bg-card border border-border rounded px-3 py-2 text-center"
                          >
                            <div className="text-xs text-muted-foreground mb-1">{index + 1}</div>
                            <div className="h-5 bg-input rounded" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Warning Alert */}
                  <Alert className="bg-destructive/10 border-destructive/30">
                    <AlertDescription className="text-destructive text-sm">
                      Never share your recovery phrase. Anyone with these words can access your funds.
                    </AlertDescription>
                  </Alert>

                  {/* Copy Button */}
                  <button
                    onClick={handleCopy}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-input transition"
                  >
                    <Copy size={18} />
                    <span>{copied ? 'Copied!' : 'Copy Phrase'}</span>
                  </button>

                  {/* Continue Button */}
                  <Button
                    size="lg"
                    onClick={handleNext}
                    className="w-full bg-primary hover:bg-blue-600 text-primary-foreground"
                  >
                    I Saved My Phrase Securely
                  </Button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            {/* Set Password Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Create Password</h1>
              <p className="text-muted-foreground">
                Set a strong password to secure your wallet
              </p>
            </div>

            {/* Password Card */}
            <div className="bg-card border border-border rounded-lg p-8 shadow-lg space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {passwordError && (
                <Alert className="bg-destructive/10 border-destructive/30">
                  <AlertDescription className="text-destructive text-sm">{passwordError}</AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleCreateWallet}
                size="lg"
                className="w-full bg-primary hover:bg-blue-600 text-primary-foreground"
              >
                Create Wallet
              </Button>

              <Button
                onClick={() => setStep('display')}
                variant="outline"
                size="lg"
                className="w-full border-border text-foreground hover:bg-card"
              >
                Back
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
