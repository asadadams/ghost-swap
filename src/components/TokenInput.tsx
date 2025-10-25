import React from 'react';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { ChevronDown } from 'lucide-react';
import TokenSelector from './TokenSelector';

interface Token {
    value: string;
    label: string;
    name: string;
    balance: string;
}

interface TokenInputProps {
    token: string;
    amount: string;
    onAmountChange: (val: string) => void;
    onTokenChange: (val: string) => void;
    isInput?: boolean;
    onOpenChange?: (open: boolean) => void;
    tokens: Token[]; // Pass tokens array
    popularTokens: string[]; // Pass popularTokens array
    inputModalOpen: boolean;
    outputModalOpen: boolean;
    setInputModalOpen: (open: boolean) => void;
    setOutputModalOpen: (open: boolean) => void;
}

const TokenInput: React.FC<TokenInputProps> = ({
    token,
    amount,
    onAmountChange,
    onTokenChange,
    isInput = true,
    onOpenChange,
    tokens,
    popularTokens,
    inputModalOpen,
    outputModalOpen,
    setInputModalOpen,
    setOutputModalOpen
}) => {
    const modalOpen = isInput ? inputModalOpen : outputModalOpen;
    const setModalOpen = isInput ? setInputModalOpen : setOutputModalOpen;
    const isSelected = token !== 'Select a token';
    const triggerWidth = isSelected ? '28' : '32'; // Tailwind scale for width and pr

    return (
        <div className="relative mt-2">
            <Input
                type="number"
                value={amount}
                onChange={(e) => onAmountChange(e.target.value)}
                placeholder="0.00"
                className={`text-4xl! font-bold bg-gray-900! border-0 pr-${triggerWidth} focus-visible:ring-0 p-0
                 [appearance:textfield] 
    [&::-webkit-inner-spin-button]:appearance-none 
    [&::-webkit-outer-spin-button]:appearance-none"
                `}
                // disabled={!isWalletConnected}
            />
            <Dialog open={modalOpen} onOpenChange={(open) => {
                setModalOpen(open);
                onOpenChange?.(open);
            }}>
                <DialogTrigger asChild className={`absolute right-0 top-0 h-full w-${triggerWidth} border-0 bg-transparent p-2 focus-visible:ring-0`}>
                    <div className={`flex items-center justify-between h-full cursor-pointer rounded-full px-3 py-1 transition-colors bg-gray-800! ${isSelected ? 'bg-blue-600! hover:bg-blue-500!' : 'bg-pink-500! hover:bg-pink-400!'}`}>
                        {isSelected ? (
                            <>
                                <div className="flex items-center gap-2">
                                    <span className="w-5 h-5 bg-white rounded-full shrink-0" /> {/* Placeholder for token icon; adjust bg/color per token */}
                                    <span className="text-sm font-semibold text-white">{token}</span>
                                </div>
                                <ChevronDown className="w-4 h-4 mt-1 text-white" />
                            </>
                        ) : (
                            <>
                                <span className="text-sm font-semibold text-white">Select token</span>
                                <ChevronDown className="w-4 h-4 mt-1 text-white" />
                            </>
                        )}
                    </div>
                </DialogTrigger>
                <DialogContent className="w-[95vw] max-w-md bg-gray-900 border-gray-700 p-0">
                    <TokenSelector
                        onSelect={onTokenChange}
                        tokens={tokens}
                        popularTokens={popularTokens}
                        currentToken={token}
                        onClose={() => setModalOpen(false)}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default TokenInput;