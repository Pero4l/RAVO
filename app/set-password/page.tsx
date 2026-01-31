'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

export default function SetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({})

  const getPasswordStrength = () => {
    if (!password) return { score: 0, label: '', color: '' }
    let score = 0
    if (password.length >= 8) score++
    if (password.length >= 12) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++

    const strengths = [
      { score: 0, label: '', color: '' },
      { score: 1, label: 'Weak', color: 'text-destructive' },
      { score: 2, label: 'Fair', color: 'text-yellow-500' },
      { score: 3, label: 'Good', color: 'text-blue-500' },
      { score: 4, label: 'Strong', color: 'text-accent' },
      { score: 5, label: 'Very Strong', color: 'text-accent' },
    ]

    return strengths[Math.min(score, 5)]
  }

  const strength = getPasswordStrength()
  const isPasswordValid = password && password.length >= 8
  const isConfirmValid = isPasswordValid && password === confirmPassword
  const canSubmit = isPasswordValid && isConfirmValid

  const handleSubmit = () => {
    const newErrors: { password?: string; confirmPassword?: string } = {}

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Set Password</h1>
          <p className="text-muted-foreground">
            Create a strong password to protect your wallet.
          </p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          {/* Password Input */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-2 block">Password</label>
            <Input
              type="password"
              placeholder="Enter a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`bg-input border-border text-foreground ${errors.password ? 'border-destructive' : ''}`}
            />
            {errors.password && (
              <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password Input */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-2 block">Confirm Password</label>
            <Input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`bg-input border-border text-foreground ${errors.confirmPassword ? 'border-destructive' : ''}`}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Password Strength */}
          {password && (
            <div className="mb-8 p-4 bg-background rounded-lg border border-border">
              <div className="mb-3">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-foreground">Password Strength</label>
                  <span className={`text-sm font-medium ${strength.color}`}>
                    {strength.label}
                  </span>
                </div>
                <div className="h-2 bg-input rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      strength.score === 1 ? 'w-1/5 bg-destructive' :
                      strength.score === 2 ? 'w-2/5 bg-yellow-500' :
                      strength.score === 3 ? 'w-3/5 bg-blue-500' :
                      strength.score >= 4 ? 'w-full bg-accent' : ''
                    }`}
                  />
                </div>
              </div>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p className="flex items-center gap-2">
                  {password.length >= 8 ? (
                    <CheckCircle2 size={14} className="text-accent" />
                  ) : (
                    <div className="w-3 h-3 rounded-full border border-muted" />
                  )}
                  At least 8 characters
                </p>
                <p className="flex items-center gap-2">
                  {/[A-Z]/.test(password) ? (
                    <CheckCircle2 size={14} className="text-accent" />
                  ) : (
                    <div className="w-3 h-3 rounded-full border border-muted" />
                  )}
                  One uppercase letter
                </p>
                <p className="flex items-center gap-2">
                  {/[0-9]/.test(password) ? (
                    <CheckCircle2 size={14} className="text-accent" />
                  ) : (
                    <div className="w-3 h-3 rounded-full border border-muted" />
                  )}
                  One number
                </p>
              </div>
            </div>
          )}

          {/* Helper Text */}
          <div className="mb-6 p-3 bg-blue-500/10 border border-primary/30 rounded-lg">
            <p className="text-xs text-secondary-foreground leading-relaxed">
              Your password encrypts your wallet locally on your device. We cannot recover it if you forget it.
            </p>
          </div>

          {/* Create Wallet Button */}
          <Link href={canSubmit ? '/dashboard' : '#'}>
            <Button
              size="lg"
              className="w-full bg-primary hover:bg-blue-600 text-primary-foreground disabled:opacity-50"
              disabled={!canSubmit}
              onClick={handleSubmit}
            >
              Create Wallet
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
