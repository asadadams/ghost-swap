import { useQuery } from '@tanstack/react-query';
import { Kasplex } from 'kasplex-api';
import { useAccount } from 'wagmi';
import { createPublicClient, http } from 'viem';
import { kasplexMainnet } from '@/lib/chains';
import { erc20Abi } from 'viem';
import type { Token } from '@/types';

const publicClient = createPublicClient({ chain: kasplexMainnet, transport: http() });
const kasplex = new Kasplex('testnet');  // Switch to 'mainnet' for prod

// Hardcoded fallback/mappings (update with real L2 CAs from explorer)
const fallbackTokens: Token[] = [
  { value: 'KAS', label: 'KAS', name: 'Kaspa', balance: '0', decimals: 18 },
  { value: 'KRC', label: 'KRC', name: 'KRC Token', balance: '0', decimals: 0, isKRC20: true },
  { value: 'KASPU', label: 'KASPU', name: 'Kaspa Utility', balance: '0', decimals: 0, isKRC20: true },
];
const l2TokenMap: Record<string, `0x${string}`> = {
  KRC: '0x...KRC_L2_CA',  // e.g., bridged KRC20 on Kasplex L2
  KASPU: '0x...KASPU_L2_CA',
};

export const useTokens = () => {
  const { address } = useAccount();

  return useQuery({
    queryKey: ['tokens', address],
    queryFn: async () => {
      try {
        // Fetch KRC20 list via library
        const { result: tokens } = await kasplex.getTokenList();
        let tokenList: Token[] = tokens.map((t: any) => ({
          value: t.tick,
          label: t.tick,
          name: t.name || t.tick,
          balance: '0',
          decimals: parseInt(t.dec || '0'),
          isKRC20: true,
        }));
        tokenList.unshift({ value: 'KAS', label: 'KAS', name: 'Kaspa', balance: '0', decimals: 18 });

        if (address) {
          // Fetch balances: KRC20 via library, L2 via viem
          const balances = await Promise.all(
            tokenList.map(async (token) => {
              if (token.value === 'KAS') {
                const bal = await publicClient.getBalance({ address });
                return { ...token, balance: (bal / BigInt(10 ** 18)).toString() };
              }
              if (token.isKRC20) {
                // L1 KRC20 balance via library
                const { result: balData } = await kasplex.getTokenBalanceOfAddress(address, token.value);
                token.balance = balData.balance.toString();
                // Map to L2 CA for swaps if bridged
                if (l2TokenMap[token.value]) {
                  const l2Bal = await publicClient.readContract({
                    address: l2TokenMap[token.value],
                    abi: erc20Abi,
                    functionName: 'balanceOf',
                    args: [address],
                  }) as bigint;
                  token.balance = (l2Bal / BigInt(10 ** token.decimals)).toString();
                  token.value = l2TokenMap[token.value];
                }
              }
              return token;
            })
          );
          return balances;
        }
        return tokenList;
      } catch (err) {
        console.error('Kasplex API failed:', err);
        return fallbackTokens;
      }
    },
    enabled: !!address,
  });
};