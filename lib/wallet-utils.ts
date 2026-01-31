import { ethers } from 'ethers'

export interface StoredWallet {
  address: string
  encryptedMnemonic: string
  encryptedPrivateKey: string
  createdAt: number
  network: string
}

export interface WalletData {
  address: string
  mnemonic: string
  privateKey: string
}

// Generate a new wallet with mnemonic using ethers
export function generateWallet(): WalletData {
  try {
    const wallet = ethers.Wallet.createRandom()
    const mnemonic = wallet.mnemonic?.phrase || ''
    const privateKey = wallet.privateKey

    return {
      address: wallet.address,
      mnemonic,
      privateKey,
    }
  } catch (error) {
    console.error('Error in generateWallet:', error)
    throw new Error('Failed to generate wallet')
  }
}

// Create wallet from mnemonic using ethers
export function walletFromMnemonic(mnemonic: string): WalletData {
  try {
    const wallet = ethers.Wallet.fromPhrase(mnemonic)
    const privateKey = wallet.privateKey

    return {
      address: wallet.address,
      mnemonic,
      privateKey,
    }
  } catch (error) {
    console.error(' Error in walletFromMnemonic:', error)
    throw new Error('Invalid mnemonic phrase')
  }
}

// Create wallet from private key
export function walletFromPrivateKey(privateKey: string): WalletData {
  const wallet = new ethers.Wallet(privateKey)
  return {
    address: wallet.address,
    mnemonic: '',
    privateKey,
  }
}

// Simple encryption using btoa/atob (for demo only - use proper encryption in production)
export function encryptData(data: string, password: string): string {
  return btoa(JSON.stringify({ data, password }))
}

export function decryptData(encrypted: string, password: string): string {
  const decoded = JSON.parse(atob(encrypted))
  if (decoded.password !== password) {
    throw new Error('Invalid password')
  }
  return decoded.data
}

// Format address
export function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

// Validate Ethereum address
export function isValidAddress(address: string): boolean {
  return ethers.isAddress(address)
}

// Format date
export function formatDate(timestamp?: number): string {
  if (!timestamp) return 'Unknown'
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
