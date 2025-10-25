import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { createConfig, http } from 'wagmi';
import { connectorsForWallets } from '@rainbow-me/rainbowkit';
import {
  metaMaskWallet,
  walletConnectWallet,
  coinbaseWallet,
} from '@rainbow-me/rainbowkit/wallets';
import { kasplexMainnet, kasplexTestnet } from './chains';

const chains = [kasplexMainnet, kasplexTestnet];

const connectors = connectorsForWallets(
  [
    {
      groupName: 'Recommended',
      wallets: [metaMaskWallet, walletConnectWallet, coinbaseWallet],
    },
  ],
  {
    appName: 'GhostSwap',
    projectId: 'ac8bdeae02b5352ab5136e0bca99a844',
  }
);

export const config = createConfig({
  chains,
  connectors,
  transports: {
    [kasplexMainnet.id]: http(),
    [kasplexTestnet.id]: http(),
  },
});

export function RainbowKitSetup({ children }: { children: React.ReactNode }) {
  return <RainbowKitProvider chains={chains}>{children}</RainbowKitProvider>;
}