import { createConfig, http } from 'wagmi';
import { injected } from '@wagmi/connectors';  // Metamask
import { kasplexMainnet } from './chains.ts';

export const wagmiConfig = createConfig({
  chains: [kasplexMainnet],
  connectors: [injected()],
  transports: { [kasplexMainnet.id]: http() },
});