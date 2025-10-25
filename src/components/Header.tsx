import React from 'react';
import { Button } from '@/components/ui/button';
import { HelpCircle, Settings } from 'lucide-react';

interface HeaderProps {
    isWalletConnected: boolean;
    onConnectWallet: () => void;
}

const Header: React.FC<HeaderProps> = ({ isWalletConnected, onConnectWallet }) => {
    return (
        <header className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
            <div className="flex items-center gap-8">
                <h1 className="text-2xl font-bold text-pink-400">🐎 GhostSwap</h1>
                <nav className="flex gap-6">
                    <Button variant="ghost" className="text-white hover:text-pink-400">Trade</Button>
                    <Button variant="ghost" className="text-white hover:text-pink-400">Portfolio</Button>
                    <Button variant="ghost" className="text-white hover:text-pink-400">Buy Crypto</Button>
                </nav>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-white hover:text-pink-400" onClick={onConnectWallet}>
                    {isWalletConnected ? 'Wallet Connected' : 'Connect Wallet'}
                </Button>
                <HelpCircle className="w-5 h-5 text-gray-400 cursor-pointer" />
                <Settings className="w-5 h-5 text-gray-400 cursor-pointer" />
            </div>
        </header>
    );
};

export default Header;