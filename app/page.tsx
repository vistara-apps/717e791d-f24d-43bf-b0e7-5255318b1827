'use client';

import { useState, useEffect } from 'react';
import { ConnectWallet } from './components/ConnectWallet';
import { ThemeToggle } from './components/ThemeToggle';
import { LiveStreamCard } from './components/LiveStreamCard';
import { CreatorDashboard } from './components/CreatorDashboard';
import { TipInterface } from './components/TipInterface';
import { Zap, Radio, TrendingUp } from 'lucide-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [activeView, setActiveView] = useState<'viewer' | 'creator'>('viewer');
  const [selectedStream, setSelectedStream] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="animate-pulse-slow">
          <Zap className="w-12 h-12 text-accent" />
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-fg">CreatorTipStream</h1>
                <p className="text-xs text-fg/60">Powered by Base & x402</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <ConnectWallet />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex gap-2 p-1 bg-surface rounded-lg w-fit">
          <button
            onClick={() => setActiveView('viewer')}
            className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
              activeView === 'viewer'
                ? 'bg-accent text-white shadow-card'
                : 'text-fg/60 hover:text-fg'
            }`}
          >
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4" />
              Watch & Tip
            </div>
          </button>
          <button
            onClick={() => setActiveView('creator')}
            className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
              activeView === 'creator'
                ? 'bg-accent text-white shadow-card'
                : 'text-fg/60 hover:text-fg'
            }`}
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Creator Dashboard
            </div>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        {activeView === 'viewer' ? (
          <div className="space-y-8 animate-fade-in">
            {/* Hero Section */}
            <div className="glass rounded-lg p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-fg mb-2">
                Support Your Favorite Creators
              </h2>
              <p className="text-fg/70 max-w-2xl mx-auto">
                Send instant crypto tips during live streams. Low fees, powered by Base and x402 payments.
              </p>
            </div>

            {/* Live Streams Grid */}
            <div>
              <h3 className="text-2xl font-bold text-fg mb-6">Live Now</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <LiveStreamCard
                  streamId="stream-1"
                  creatorName="Amuna Creator"
                  creatorAvatar="/avatars/creator1.png"
                  title="Building on Base - Live Coding Session"
                  viewers={1247}
                  totalTips={16502}
                  isLive={true}
                  onSelect={() => setSelectedStream('stream-1')}
                />
                <LiveStreamCard
                  streamId="stream-2"
                  creatorName="CryptoArtist"
                  creatorAvatar="/avatars/creator2.png"
                  title="NFT Art Creation Process"
                  viewers={892}
                  totalTips={8340}
                  isLive={true}
                  onSelect={() => setSelectedStream('stream-2')}
                />
                <LiveStreamCard
                  streamId="stream-3"
                  creatorName="DeFi Guru"
                  creatorAvatar="/avatars/creator3.png"
                  title="Market Analysis & Trading Tips"
                  viewers={2103}
                  totalTips={24567}
                  isLive={true}
                  onSelect={() => setSelectedStream('stream-3')}
                />
              </div>
            </div>

            {/* Tip Interface Modal */}
            {selectedStream && (
              <TipInterface
                streamId={selectedStream}
                onClose={() => setSelectedStream(null)}
              />
            )}
          </div>
        ) : (
          <div className="animate-fade-in">
            <CreatorDashboard />
          </div>
        )}
      </div>
    </main>
  );
}
