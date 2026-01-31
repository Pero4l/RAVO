'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

const RECOVERY_PHRASE = [
  'abandon', 'ability', 'able', 'about', 'above', 'absent', 'absorb', 'abstract',
  'abuse', 'access', 'accident', 'account'
]

const SHUFFLE_WORDS = ['account', 'about', 'abandon', 'ability', 'able', 'above',
  'absent', 'absorb', 'abstract', 'abuse', 'access', 'accident']

export default function ConfirmWalletPage() {
  const [selectedWords, setSelectedWords] = useState<string[]>([])
  const [availableWords, setAvailableWords] = useState(SHUFFLE_WORDS)
  const [error, setError] = useState('')

  const isCorrect = selectedWords.join(' ') === RECOVERY_PHRASE.join(' ')
  const isComplete = selectedWords.length === 12

  const handleWordClick = (word: string) => {
    setSelectedWords([...selectedWords, word])
    setAvailableWords(availableWords.filter(w => w !== word))
    setError('')
  }

  const handleRemoveWord = (index: number) => {
    const word = selectedWords[index]
    setAvailableWords([...availableWords, word].sort())
    setSelectedWords(selectedWords.filter((_, i) => i !== index))
    setError('')
  }

  const handleContinue = () => {
    if (!isCorrect) {
      setError('Phrase is incorrect. Please try again.')
      return
    }
    // In a real app, we would navigate to the next page
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Confirm Recovery Phrase</h1>
          <p className="text-muted-foreground">
            Click the words in the correct order to verify your recovery phrase.
          </p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          {/* Selected Words */}
          <div className="mb-8">
            <label className="text-sm font-medium text-foreground mb-3 block">Your Order</label>
            <div className="bg-background rounded-lg p-4 border border-border min-h-24">
              {selectedWords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selectedWords.map((word, index) => (
                    <button
                      key={index}
                      onClick={() => handleRemoveWord(index)}
                      className="bg-primary hover:bg-blue-600 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 transition"
                    >
                      <span>{index + 1}.</span>
                      <span>{word}</span>
                      <span className="ml-1">×</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">Select words below to begin</p>
              )}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-destructive/10 border border-destructive/30 rounded-lg flex gap-2">
              <AlertCircle size={18} className="text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Available Words */}
          <div className="mb-8">
            <label className="text-sm font-medium text-foreground mb-3 block">Select Words</label>
            <div className="flex flex-wrap gap-2">
              {availableWords.map((word) => (
                <button
                  key={word}
                  onClick={() => handleWordClick(word)}
                  className="bg-input hover:bg-border text-foreground px-4 py-2 rounded-lg text-sm font-medium transition disabled:opacity-50"
                  disabled={selectedWords.length === 12}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          {/* Continue Button */}
          <Link href={isCorrect ? '/set-password' : '#'}>
            <Button
              size="lg"
              className="w-full bg-primary hover:bg-blue-600 text-primary-foreground disabled:opacity-50"
              disabled={!isComplete}
              onClick={handleContinue}
            >
              Continue to Set Password
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
