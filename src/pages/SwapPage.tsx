import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { ArrowDown, RefreshCw, Cog, HelpCircle, Settings } from 'lucide-react';
import Header from '@/components/Header';
import TokenInput from '@/components/TokenInput';
import Footer from '@/components/Footer';


interface Token {
    value: string;
    label: string; // symbol
    name: string;
    balance: string;
}

const tokens: Token[] = [
    { value: 'USDT', label: 'USDT', name: 'Tether USD', balance: '0' },
    { value: 'ETH', label: 'ETH', name: 'Ether', balance: '0' },
    { value: 'BNB', label: 'BNB', name: 'BNB', balance: '0' },
    { value: 'USDC', label: 'USDC', name: 'USD Coin', balance: '0' },
    { value: 'WBTC', label: 'WBTC', name: 'Wrapped BTC', balance: '0' },
    { value: 'WETH', label: 'WETH', name: 'Wrapped Ether', balance: '0' },
    { value: '1INCH', label: '1INCH', name: '1inch', balance: '0' },
    // Add more as needed
];

const popularTokens = ['ETH', 'USDC', 'USDT', 'WETH', 'WBTC', 'BNB', '1INCH'];

const SwapScreen: React.FC = () => {
    const [inputAmount, setInputAmount] = useState('0.00323');
    const [inputToken, setInputToken] = useState('ETH');
    const [outputToken, setOutputToken] = useState('Select a token');
    const [isWalletConnected, setIsWalletConnected] = useState(false);
    const [inputModalOpen, setInputModalOpen] = useState(false);
    const [outputModalOpen, setOutputModalOpen] = useState(false);
    const [slippageModalOpen, setSlippageModalOpen] = useState(false);
    const [selectedSlippage, setSelectedSlippage] = useState('0.5');
    const [customSlippage, setCustomSlippage] = useState('');

    const handleConnectWallet = () => {
        // Placeholder for wallet connection logic
        setIsWalletConnected(!isWalletConnected);
    };

    const handleRecalculate = () => {
        // Placeholder for recalculating rates
        console.log('Recalculate');
    };

    const handlePresetSelect = (value: string) => {
        setSelectedSlippage(value);
        if (value !== 'custom') {
            setCustomSlippage('');
        }
    };

    const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCustomSlippage(e.target.value);
        setSelectedSlippage('custom');
    };

    const handleSaveSlippage = () => {
        // Placeholder for saving slippage settings
        console.log('Saved slippage:', selectedSlippage === 'custom' ? customSlippage : selectedSlippage);
        setSlippageModalOpen(false);
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-900 text-white">
            <Header
                isWalletConnected={isWalletConnected}
                onConnectWallet={handleConnectWallet}
            />

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center p-6">
                <Card className="w-full max-w-md bg-gray-800 border-gray-700">
                    <CardContent>
                        {/* Top Icons Row */}
                        <div className="flex justify-end items-center gap-2">
                            <button onClick={handleRecalculate} className="p-2 text-gray-400 hover:text-white transition-colors">
                                <RefreshCw className="w-5 h-5" />
                            </button>
                            <Dialog open={slippageModalOpen} onOpenChange={setSlippageModalOpen}>
                                <DialogTrigger asChild>
                                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                                        <Cog className="w-5 h-5" />
                                    </button>
                                </DialogTrigger>
                                <DialogContent className="w-[30vw] max-w-sm bg-gray-900 border-gray-700 p-0">
                                    <div className="flex flex-col h-[34vh]">
                                        <DialogHeader className="p-4 border-b border-gray-800">
                                            <DialogTitle className="text-lg font-semibold">Swap Settings</DialogTitle>
                                        </DialogHeader>
                                        <div className="flex-1 overflow-y-auto p-4 space-y-6">
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <Label className="text-sm text-gray-300">Max slippage <HelpCircle className="w-4 h-4 ml-1 text-gray-400" /></Label>
                                                </div>
                                                <div className="flex gap-1 flex-wrap">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className={`px-2 py-1 text-xs bg-gray-800 text-gray-300 border-gray-700 ${selectedSlippage === '0.1' ? 'bg-blue-600 text-white' : ''}`}
                                                        onClick={() => handlePresetSelect('0.1')}
                                                    >
                                                        0.1%
                                                    </Button>
                                                    <Button
                                                        variant="default"
                                                        size="sm"
                                                        className={`px-2 py-1 text-xs ${selectedSlippage === '0.5' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'}`}
                                                        onClick={() => handlePresetSelect('0.5')}
                                                    >
                                                        0.5%
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className={`px-2 py-1 text-xs bg-gray-800 text-gray-300 border-gray-700 ${selectedSlippage === '1' ? 'bg-blue-600 text-white' : ''}`}
                                                        onClick={() => handlePresetSelect('1')}
                                                    >
                                                        1%
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className={`px-2 py-1 text-xs bg-gray-800 text-gray-300 border-gray-700 ${selectedSlippage === '5' ? 'bg-blue-600 text-white' : ''}`}
                                                        onClick={() => handlePresetSelect('5')}
                                                    >
                                                        5%
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className={`px-2 py-1 text-xs bg-gray-800 text-gray-300 border-gray-700 ${selectedSlippage === 'custom' ? 'bg-blue-600 text-white' : ''}`}
                                                        onClick={() => handlePresetSelect('custom')}
                                                    >
                                                        Custom
                                                    </Button>

                                                    {selectedSlippage === 'custom' && (
                                                        <div className="flex items-center flex-row">
                                                            <Input
                                                                type="number"
                                                                value={customSlippage}
                                                                onChange={handleCustomChange}
                                                                placeholder="0.5"
                                                                className="bg-gray-800 border-gray-700 text-white w-20"
                                                                step="0.1"
                                                            />
                                                            <span className="text-xs text-gray-400 ml-2">%</span>
                                                        </div>
                                                    )}
                                                </div>

                                            </div>
                                        </div>
                                        <div className="p-4 border-t border-gray-800">
                                            <Button onClick={handleSaveSlippage} className="w-full bg-blue-600 hover:bg-blue-700">Save</Button>
                                        </div>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <div className="mt-6">
                            <div className="space-y-3">
                                <div className="space-y-2 bg-gray-900 rounded-lg p-4">
                                    <label className="text-sm text-gray-300">You pay</label>
                                    <TokenInput
                                        token={inputToken}
                                        amount={inputAmount}
                                        onAmountChange={setInputAmount}
                                        onTokenChange={setInputToken}
                                        isInput={true}
                                        tokens={tokens}
                                        popularTokens={popularTokens}
                                        inputModalOpen={inputModalOpen}
                                        outputModalOpen={outputModalOpen}
                                        setInputModalOpen={setInputModalOpen}
                                        setOutputModalOpen={setOutputModalOpen}
                                    />
                                    <p className="text-xs text-gray-400">~$1,962.82</p> {/* Placeholder balance */}
                                </div>
                                <div className="flex justify-center">
                                    <ArrowDown className="w-6 h-6 text-gray-400" />
                                </div>
                                <div className="space-y-2 bg-gray-900 rounded-lg p-4">
                                    <label className="text-sm text-gray-300">You receive</label>
                                    <TokenInput
                                        token={outputToken}
                                        amount="0"
                                        onAmountChange={() => { }} // Placeholder
                                        onTokenChange={setOutputToken}
                                        isInput={false}
                                        tokens={tokens}
                                        popularTokens={popularTokens}
                                        inputModalOpen={inputModalOpen}
                                        outputModalOpen={outputModalOpen}
                                        setInputModalOpen={setInputModalOpen}
                                        setOutputModalOpen={setOutputModalOpen}
                                    />
                                </div>
                                <Button
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6"
                                    onClick={handleConnectWallet}
                                    disabled={!isWalletConnected}
                                >
                                    {isWalletConnected ? 'Swap' : 'Connect Wallet'}
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>

            <Footer />
        </div>
    );
};

export default SwapScreen;