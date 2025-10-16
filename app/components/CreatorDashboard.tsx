'use client';

import { TrendingUp, Users, Zap, DollarSign } from 'lucide-react';

export function CreatorDashboard() {
  const stats = [
    { label: 'Total Earnings', value: '16,502 x402', icon: DollarSign, color: 'text-success' },
    { label: 'Active Viewers', value: '1,247', icon: Users, color: 'text-accent' },
    { label: 'Tips Today', value: '89', icon: Zap, color: 'text-warning' },
    { label: 'Growth', value: '+24%', icon: TrendingUp, color: 'text-success' },
  ];

  const topTippers = [
    { name: 'CryptoWhale', amount: 5000, rank: 1 },
    { name: 'DeFiEnthusiast', amount: 3200, rank: 2 },
    { name: 'BaseBuilder', amount: 2800, rank: 3 },
    { name: 'NFTCollector', amount: 1900, rank: 4 },
    { name: 'Web3Dev', amount: 1500, rank: 5 },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="glass rounded-lg p-6 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
              <span className="text-2xl font-bold text-fg">{stat.value}</span>
            </div>
            <p className="text-sm text-fg/60">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Top Tippers */}
      <div className="glass rounded-lg p-6">
        <h3 className="text-xl font-bold text-fg mb-6 flex items-center gap-2">
          <Zap className="w-6 h-6 text-warning" />
          Top Tippers
        </h3>
        <div className="space-y-4">
          {topTippers.map((tipper) => (
            <div
              key={tipper.rank}
              className="flex items-center justify-between p-4 bg-bg rounded-lg border border-border hover:border-accent transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  tipper.rank === 1 ? 'bg-warning text-bg' :
                  tipper.rank === 2 ? 'bg-fg/20 text-fg' :
                  tipper.rank === 3 ? 'bg-accent/20 text-accent' :
                  'bg-surface text-fg/60'
                }`}>
                  #{tipper.rank}
                </div>
                <div>
                  <p className="font-medium text-fg">{tipper.name}</p>
                  <p className="text-sm text-fg/60">Supporter</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-fg">{tipper.amount.toLocaleString()}</p>
                <p className="text-xs text-fg/60">x402</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Go Live Button */}
      <div className="glass rounded-lg p-8 text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center">
          <Zap className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-fg mb-2">Ready to Go Live?</h3>
        <p className="text-fg/70 mb-6 max-w-md mx-auto">
          Start your live stream and connect with your audience. Receive tips in real-time.
        </p>
        <button className="px-8 py-3 bg-accent hover:bg-accent/90 text-white font-medium rounded-lg transition-all duration-200 shadow-card hover:shadow-elevate">
          Start Live Stream
        </button>
      </div>
    </div>
  );
}
