'use client';

import { Wallet } from 'lucide-react';

export function ConnectWallet() {
  return (
    <button className="px-6 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-all duration-200 shadow-card hover:shadow-elevate flex items-center gap-2">
      <Wallet className="w-4 h-4" />
      Connect Wallet
    </button>
  );
}
