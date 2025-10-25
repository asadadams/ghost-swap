import { defineChain } from 'viem';

export const kasplexMainnet = defineChain({
  id: 202555,
  name: 'Kasplex L2',
  nativeCurrency: { name: 'Kaspa', symbol: 'KAS', decimals: 18 },
  rpcUrls: { default: { http: ['https://evmrpc.kasplex.org'] } },
  blockExplorers: { default: { name: 'KasplexScan', url: 'https://explorer.kasplex.org' } },
});

export const kasplexTestnet = defineChain({
  id: 167012,
  name: 'Kasplex L2 Testnet',
  nativeCurrency: { name: 'Kaspa', symbol: 'KAS', decimals: 18 },
  rpcUrls: { default: { http: ['https://testnet-rpc.kasplex.org'] } },
  blockExplorers: { default: { name: 'KasplexScan Testnet', url: 'https://testnet-explorer.kasplex.org' } },
});