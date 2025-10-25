import React, { useState } from 'react';
import { DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ChevronLeft, Search } from 'lucide-react';

interface Token {
    value: string;
    label: string;
    name: string;
    balance: string;
}

interface TokenSelectorProps {
    onSelect: (token: string) => void;
    tokens: Token[];
    popularTokens: string[];
    currentToken: string;
    onClose: () => void;
}

const TokenSelector: React.FC<TokenSelectorProps> = ({ onSelect, tokens, popularTokens, currentToken, onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTokens = tokens.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (value: string) => {
        onSelect(value);
        onClose();
    };

    return (
        <div className="flex flex-col h-[80vh] max-h-[600px] ">
            <DialogHeader className="flex flex-row items-center gap-2 p-4 border-b border-gray-800">
                <button onClick={onClose} className="p-1">
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                </button>
                <div className="flex-1 flex justify-center">
                    <DialogTitle className="text-lg font-semibold">Select a token</DialogTitle>
                </div>
            </DialogHeader>

            <div className="flex-1 overflow-hidden flex flex-col">
                <div className="p-4 border-b border-gray-800">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                            placeholder="Search by name or paste address"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2">
                    {/* Popular Tokens Row - Sticky */}
                    <div className="sticky top-0 bg-gray-900 z-10 flex gap-2 mb-4 pb-2 border-b border-gray-800">
                        {popularTokens.map((pt) => {
                            const token = tokens.find(t => t.label === pt);
                            if (!token) return null;
                            const isSelected = currentToken === token.value;
                            return (
                                <button
                                    key={pt}
                                    onClick={() => handleSelect(token.value)}
                                    className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 ${isSelected ? 'border-blue-500 bg-blue-500/20' : 'border-transparent'
                                        } hover:bg-gray-800`}
                                >
                                    <span className="text-xs font-bold">{pt}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Token List */}
                    <div className="space-y-2 pt-4"> {/* Add pt-4 to account for sticky height */}
                        {filteredTokens.map((token) => {
                            const isSelected = currentToken === token.value;
                            return (
                                <button
                                    key={token.value}
                                    onClick={() => handleSelect(token.value)}
                                    className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-800 ${isSelected ? 'bg-blue-500/10 border border-blue-500/30' : ''
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center shrink-0`}>
                                            <span className="text-xs font-bold">{token.label}</span>
                                        </div>
                                        <div className="text-left">
                                            <p className="font-semibold text-white">{token.name}</p>
                                            <p className="text-sm text-gray-400">{token.label}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1 text-right">
                                        <p className="text-sm font-semibold text-white">{token.balance} {token.label}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TokenSelector;