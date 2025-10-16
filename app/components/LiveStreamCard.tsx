'use client';

import { Eye, Zap, Radio } from 'lucide-react';

interface LiveStreamCardProps {
  streamId: string;
  creatorName: string;
  creatorAvatar: string;
  title: string;
  viewers: number;
  totalTips: number;
  isLive: boolean;
  onSelect: () => void;
}

export function LiveStreamCard({
  creatorName,
  title,
  viewers,
  totalTips,
  isLive,
  onSelect,
}: LiveStreamCardProps) {
  return (
    <div
      onClick={onSelect}
      className="glass rounded-lg overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-card hover:scale-105 animate-fade-in"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gradient-to-br from-accent/20 to-surface">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center animate-pulse-slow">
            <Radio className="w-8 h-8 text-white" />
          </div>
        </div>
        {isLive && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse-slow"></span>
            LIVE
          </div>
        )}
        <div className="absolute top-3 right-3 px-3 py-1 glass rounded-full flex items-center gap-1 text-xs font-medium text-fg">
          <Eye className="w-3 h-3" />
          {viewers.toLocaleString()}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center text-white font-bold">
            {creatorName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-fg truncate">{title}</h3>
            <p className="text-sm text-fg/60">{creatorName}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-warning" />
            <span className="text-sm font-medium text-fg">
              {totalTips.toLocaleString()} x402
            </span>
          </div>
          <button className="px-4 py-1.5 bg-accent hover:bg-accent/90 text-white text-sm font-medium rounded-md transition-all duration-200">
            Tip Now
          </button>
        </div>
      </div>
    </div>
  );
}
