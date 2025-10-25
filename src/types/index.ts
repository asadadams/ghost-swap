export interface Token {
  value: `0x${string}` | 'KAS' | string; // L2 CA or KRC20 tick
  label: string;
  name: string;
  balance: string;
  decimals: number;
  isKRC20?: boolean;
}