import { ethers } from "ethers";
import { NETWORKS } from "./networks";

export function getProvider(networkId: keyof typeof NETWORKS) {
  const net = NETWORKS[networkId];
  return new ethers.JsonRpcProvider(net.rpcUrl, net.chainId);
}

export function getSigner(
  privateKey: string,
  networkId: keyof typeof NETWORKS,
) {
  const provider = getProvider(networkId);
  return new ethers.Wallet(privateKey, provider);
}
