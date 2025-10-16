'use client';

import { useState } from 'react';
import { X, Zap, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useX402Payment } from '../hooks/useX402Payment';

interface TipInterfaceProps {
  streamId: string;
  onClose: () => void;
}

const TIP_AMOUNTS = [100, 500, 1000, 5000];

// Creator wallet address (replace with actual creator address or use dynamic routing)
const CREATOR_ADDRESS = '0x742d35Cc6634C0532925a3b844Bc454e4438f44e';

export function TipInterface({ streamId, onClose }: TipInterfaceProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  
  const { sendPayment, isProcessing, error, txHash, isConnected } = useX402Payment();

  const handleSendTip = async () => {
    if (!isConnected) {
      return;
    }

    try {
      await sendPayment({
        recipientAddress: CREATOR_ADDRESS,
        amountUsdc: tipAmount,
        metadata: {
          streamId,
          message,
        },
      });

      // Wait a bit to show success message
      await new Promise(resolve => setTimeout(resolve, 2000));
      onClose();
    } catch (err) {
      console.error('Tip error:', err);
    }
  };

  const tipAmount = selectedAmount || parseInt(customAmount) || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-surface rounded-t-2xl md:rounded-2xl shadow-card animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-fg">Send Tip</h3>
              <p className="text-xs text-fg/60">Support this creator</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-bg flex items-center justify-center transition-colors duration-200"
          >
            <X className="w-5 h-5 text-fg/60" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Amounts */}
          <div>
            <label className="block text-sm font-medium text-fg mb-3">
              Quick Amount
            </label>
            <div className="grid grid-cols-4 gap-2">
              {TIP_AMOUNTS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount('');
                  }}
                  className={`py-3 rounded-lg font-medium transition-all duration-200 ${
                    selectedAmount === amount
                      ? 'bg-accent text-white shadow-card'
                      : 'bg-bg text-fg/70 hover:bg-bg/80'
                  }`}
                >
                  {amount}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div>
            <label className="block text-sm font-medium text-fg mb-3">
              Custom Amount (x402)
            </label>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
              placeholder="Enter amount"
              className="w-full px-4 py-3 bg-bg border border-border rounded-lg text-fg placeholder:text-fg/40 focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-fg mb-3">
              Message (Optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add a message..."
              rows={3}
              className="w-full px-4 py-3 bg-bg border border-border rounded-lg text-fg placeholder:text-fg/40 focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 resize-none"
            />
          </div>

          {/* Summary */}
          {tipAmount > 0 && (
            <div className="p-4 bg-bg rounded-lg border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-fg/60">Tip Amount</span>
                <span className="font-bold text-fg">{tipAmount} x402</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-fg/60">Platform Fee (2%)</span>
                <span className="text-sm text-fg">{(tipAmount * 0.02).toFixed(0)} x402</span>
              </div>
              <div className="pt-2 border-t border-border flex items-center justify-between">
                <span className="font-medium text-fg">Total</span>
                <span className="font-bold text-accent">{(tipAmount * 1.02).toFixed(0)} x402</span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <p className="text-sm text-red-500">{error}</p>
            </div>
          )}

          {/* Success Message */}
          {txHash && (
            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm text-green-500 font-medium">Tip sent successfully!</p>
                <a 
                  href={`https://basescan.org/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-green-500/70 hover:text-green-500 underline"
                >
                  View transaction
                </a>
              </div>
            </div>
          )}

          {/* Send Button */}
          <button
            onClick={handleSendTip}
            disabled={tipAmount === 0 || isProcessing || !isConnected}
            className="w-full py-3 bg-accent hover:bg-accent/90 disabled:bg-accent/50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-200 shadow-card hover:shadow-elevate flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending...
              </>
            ) : !isConnected ? (
              <>
                <Zap className="w-5 h-5" />
                Connect Wallet to Tip
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Tip
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
