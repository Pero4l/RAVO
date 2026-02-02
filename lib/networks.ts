// export interface Network {
//   id: string
//   name: string
//   chainId: number
//   rpcUrl: string
//   blockExplorer: string
//   currency: string
//   decimals: number
//   icon: string
// }

// export const NETWORKS: Record<string, Network> = {
//   ethereum: {
//     id: 'ethereum',
//     name: 'Ethereum Mainnet',
//     chainId: 1,
//     rpcUrl: 'https://eth.llamarpc.com',
//     blockExplorer: 'https://etherscan.io',
//     currency: 'ETH',
//     decimals: 18,
//     icon: '⟠',
//   },
//   sepolia: {
//     id: 'sepolia',
//     name: 'Sepolia Testnet',
//     chainId: 11155111,
//     rpcUrl: 'https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161',
//     blockExplorer: 'https://sepolia.etherscan.io',
//     currency: 'ETH',
//     decimals: 18,
//     icon: '⟠',
//   },
//   polygon: {
//     id: 'polygon',
//     name: 'Polygon',
//     chainId: 137,
//     rpcUrl: 'https://polygon-rpc.com',
//     blockExplorer: 'https://polygonscan.com',
//     currency: 'MATIC',
//     decimals: 18,
//     icon: '⬡',
//   },
//   base: {
//     id: 'base',
//     name: 'Base',
//     chainId: 8453,
//     rpcUrl: 'https://mainnet.base.org',
//     blockExplorer: 'https://basescan.org',
//     currency: 'ETH',
//     decimals: 18,
//     icon: '◆',
//   },
//   arbitrum: {
//     id: 'arbitrum',
//     name: 'Arbitrum One',
//     chainId: 42161,
//     rpcUrl: 'https://arb1.arbitrum.io/rpc',
//     blockExplorer: 'https://arbiscan.io',
//     currency: 'ETH',
//     decimals: 18,
//     icon: '△',
//   },
// }

// export const DEFAULT_NETWORK = NETWORKS.ethereum

// import { ethers } from "ethers";


// const NETWORKS = {
//   sepolia: "https://eth-sepolia.g.alchemy.com/v2/qEfTkffmk6tbZu65W8y6h",
//   mainnet: "https://eth-mainnet.g.alchemy.com/v2/qEfTkffmk6tbZu65W8y6h",
//   polygon: "https://polygon-mainnet.g.alchemy.com/v2/qEfTkffmk6tbZu65W8y6h",
// };

// function getProvider(network: keyof typeof NETWORKS): ethers.JsonRpcProvider {
//   return new ethers.JsonRpcProvider(NETWORKS[network]);
// }


// export { NETWORKS, getProvider };


// export type Network = 'sepolia' | 'mainnet'

// export const DEFAULT_NETWORK: Network = 'sepolia'

// export const NETWORKS: Record<Network, {
//   id: Network
//   name: string
//   chainId: number
//   rpcUrl: string
//   symbol: string
// }> = {
//   sepolia: {
//     id: 'sepolia',
//     name: 'Sepolia Testnet',
//     chainId: 11155111,
//     rpcUrl: 'https://eth-sepolia.g.alchemy.com/v2/qEfTkffmk6tbZu65W8y6h',
//     symbol: 'ETH',
//   },
//   mainnet: {
//     id: 'mainnet',
//     name: 'Ethereum Mainnet',
//     chainId: 1,
//     rpcUrl: 'https://eth-mainnet.g.alchemy.com/v2/qEfTkffmk6tbZu65W8y6h',
//     symbol: 'ETH',
//   },
// }

export type NetworkId = 'sepolia' | 'mainnet'

export interface Network {
  id: NetworkId
  name: string
  chainId: number
  rpcUrl: string
  currency: string
  icon?: any
}

export const NETWORKS: Record<NetworkId, Network> = {
  sepolia: {
    id: 'sepolia',
    name: 'Sepolia Testnet',
    chainId: 11155111,
    rpcUrl: 'https://eth-sepolia.g.alchemy.com/v2/qEfTkffmk6tbZu65W8y6h',
    currency: 'ETH',
  },
  mainnet: {
    id: 'mainnet',
    name: 'Ethereum Mainnet',
    chainId: 1,
    rpcUrl: 'https://eth-mainnet.g.alchemy.com/v2/qEfTkffmk6tbZu65W8y6h',
    currency: 'ETH',
  },
}

export const DEFAULT_NETWORK = NETWORKS.sepolia
