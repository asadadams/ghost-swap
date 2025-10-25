import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { Token } from '@/types';

interface QuoteParams {
  amountIn: string;
  fromToken: Token['value'];
  toToken: Token['value'];
  slippage: number;
}

export const useQuote = ({ amountIn, fromToken, toToken, slippage }: QuoteParams) => {
  return useQuery({
    queryKey: ['quote', amountIn, fromToken, toToken],
    queryFn: async () => {
      const { data } = await axios.post('https://api.seaswap.xyz/v1/quote', {  // From SeaSwap docs
        amount_in: amountIn,
        from_token_address: fromToken === 'KAS' ? 'native' : fromToken,
        to_token_address: toToken === 'KAS' ? 'native' : toToken,
        slippage_tolerance: slippage / 100,
        chain_id: 202555,  // Kasplex
      });
      return data;  // { amount_out, route: [{ dex: 'KaspaDex', percent: 50 }], gas_estimate }
    },
    enabled: !!amountIn && fromToken !== toToken && amountIn !== '0',
    refetchOnWindowFocus: false,
  });
};