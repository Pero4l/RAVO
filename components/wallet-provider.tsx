'use client'

import React, { useState, useEffect, ReactNode, useCallback } from 'react'
import { ethers } from 'ethers'
import { WalletContext, WalletContextType, Transaction } from '@/lib/wallet-context'
import { NETWORKS, Network, DEFAULT_NETWORK } from '@/lib/networks'
import { generateWallet, walletFromMnemonic, walletFromPrivateKey, encryptData, decryptData } from '@/lib/wallet-utils'

interface WalletProviderProps {
  children: ReactNode
}

export function WalletProvider({ children }: WalletProviderProps) {
  const [address, setAddress] = useState<string | null>(null)
  const [privateKey, setPrivateKey] = useState<string | null>(null)
  const [mnemonic, setMnemonic] = useState<string | null>(null)
  const [currentNetwork, setCurrentNetwork] = useState<Network>(DEFAULT_NETWORK)
  const [balance, setBalance] = useState('0')
  const [balanceLoading, setBalanceLoading] = useState(false)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [transactionsLoading, setTransactionsLoading] = useState(false)
  const [settings, setSettingsState] = useState({
    autoLock: true,
    lockTimeout: 5,
    currencyDisplay: 'USD' as const,
    theme: 'dark' as const,
  })

  // Load wallet from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem('ravo_wallet')
    if (stored) {
      try {
        const data = JSON.parse(stored)
        setAddress(data.address)
        setPrivateKey(data.privateKey)
        setMnemonic(data.mnemonic || null)
        
        // Load saved network
        const savedNetwork = localStorage.getItem('ravo_network')
        if (savedNetwork && NETWORKS[savedNetwork]) {
          setCurrentNetwork(NETWORKS[savedNetwork])
        }

        // Load settings
        const savedSettings = localStorage.getItem('ravo_settings')
        if (savedSettings) {
          setSettingsState(JSON.parse(savedSettings))
        }
      } catch (error) {
        console.error('Failed to load wallet:', error)
      }
    }
  }, [])

  const refreshBalance = useCallback(async () => {
    if (!address) return

    setBalanceLoading(true)
    try {
      const provider = new ethers.JsonRpcProvider(currentNetwork.rpcUrl)
      const balanceWei = await provider.getBalance(address)
      const balanceEth = ethers.formatEther(balanceWei)
      setBalance(balanceEth)
    } catch (error) {
      console.error('Failed to fetch balance:', error)
    } finally {
      setBalanceLoading(false)
    }
  }, [address, currentNetwork])

  const refreshTransactions = useCallback(async () => {
    if (!address) return

    setTransactionsLoading(true)
    try {
      const response = await fetch(
        `/api/transactions?address=${address}&network=${currentNetwork.id}`
      )
      const data = await response.json()
      setTransactions(data.transactions || [])
    } catch (error) {
      console.error('Failed to fetch transactions:', error)
      setTransactions([])
    } finally {
      setTransactionsLoading(false)
    }
  }, [address, currentNetwork])

  // Fetch balance and transactions when network changes
  useEffect(() => {
    if (address) {
      refreshBalance()
      refreshTransactions()
    }
  }, [address, currentNetwork, refreshBalance, refreshTransactions])

  const createWallet = useCallback(async (password: string) => {
    const wallet = generateWallet()
    const encrypted = encryptData(wallet.mnemonic, password)

    const walletData = {
      address: wallet.address,
      privateKey: wallet.privateKey,
      mnemonic: wallet.mnemonic,
      network: currentNetwork.id,
    }

    localStorage.setItem('ravo_wallet', JSON.stringify(walletData))
    setAddress(wallet.address)
    setPrivateKey(wallet.privateKey)
    setMnemonic(wallet.mnemonic)
  }, [currentNetwork])

  const importWallet = useCallback(async (input: string, password: string) => {
    let wallet
    const trimmedInput = input.trim()

    if (trimmedInput.split(' ').length >= 12) {
      // Mnemonic
      wallet = walletFromMnemonic(trimmedInput)
    } else if (trimmedInput.startsWith('0x') || trimmedInput.length === 64) {
      // Private key
      wallet = walletFromPrivateKey(trimmedInput)
    } else {
      throw new Error('Invalid wallet input')
    }

    const walletData = {
      address: wallet.address,
      privateKey: wallet.privateKey,
      mnemonic: wallet.mnemonic,
      network: currentNetwork.id,
    }

    localStorage.setItem('ravo_wallet', JSON.stringify(walletData))
    setAddress(wallet.address)
    setPrivateKey(wallet.privateKey)
    setMnemonic(wallet.mnemonic)
  }, [currentNetwork])

  const changeNetwork = useCallback((networkId: string) => {
    if (NETWORKS[networkId]) {
      setCurrentNetwork(NETWORKS[networkId])
      localStorage.setItem('ravo_network', networkId)
    }
  }, [])

  const logout = useCallback(() => {
    setAddress(null)
    setPrivateKey(null)
    setMnemonic(null)
    setBalance('0')
    setTransactions([])
    localStorage.removeItem('ravo_wallet')
    localStorage.removeItem('ravo_network')
  }, [])

  const updateSettings = useCallback((newSettings: Partial<typeof settings>) => {
    setSettingsState(prev => {
      const updated = { ...prev, ...newSettings }
      localStorage.setItem('ravo_settings', JSON.stringify(updated))
      return updated
    })
  }, [])

  const value: WalletContextType = {
    address,
    privateKey,
    mnemonic,
    isConnected: !!address,
    currentNetwork,
    availableNetworks: Object.values(NETWORKS),
    changeNetwork,
    balance,
    balanceLoading,
    transactions,
    transactionsLoading,
    createWallet,
    importWallet,
    logout,
    refreshBalance,
    refreshTransactions,
    settings,
    updateSettings,
  }

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet(): WalletContextType {
  const context = React.useContext(WalletContext)
  if (context === undefined) {
    throw new Error('useWallet must be used within WalletProvider')
  }
  return context
}
