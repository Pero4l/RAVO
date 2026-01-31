'use client'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import Link from 'next/link'
import { Copy, ChevronDown, Settings, LogOut } from 'lucide-react'
import { useState } from 'react'

interface WalletHeaderProps {
  walletAddress: string
  network?: string
  onNetworkChange?: (network: string) => void
}

export function WalletHeader({
  walletAddress,
  network = 'Ethereum Mainnet',
  onNetworkChange,
}: WalletHeaderProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shortenedAddress = `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`

  return (
    <header className="bg-card border-b border-border sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Wallet Address */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-foreground hover:text-primary transition group"
        >
          <span className="font-mono text-sm">{shortenedAddress}</span>
          <Copy size={16} className="opacity-0 group-hover:opacity-100 transition" />
          {copied && <span className="text-xs text-accent">Copied!</span>}
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Network Selector */}
          {onNetworkChange && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="border-border text-foreground bg-transparent">
                  {network}
                  <ChevronDown size={16} className="ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card border-border text-foreground">
                <DropdownMenuItem onClick={() => onNetworkChange('Ethereum Mainnet')}>
                  Ethereum Mainnet
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onNetworkChange('Sepolia Testnet')}>
                  Sepolia Testnet
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onNetworkChange('Polygon')}>
                  Polygon
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Settings Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-input text-foreground">
                <Settings size={18} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card border-border text-foreground">
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex items-center gap-2 cursor-pointer">
                  <Settings size={14} />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer text-destructive hover:text-destructive">
                <LogOut size={14} />
                Disconnect
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
