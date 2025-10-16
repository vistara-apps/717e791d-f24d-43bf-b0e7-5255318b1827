import { useState } from 'react';
import { useWalletClient, useAccount, usePublicClient } from 'wagmi';
import { parseUnits, encodeFunctionData, type Hash } from 'viem';
import { base } from 'wagmi/chains';
import axios from 'axios';

// USDC contract address on Base
const USDC_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';

// ERC20 ABI for transfer and balanceOf
const ERC20_ABI = [
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
] as const;

export interface PaymentParams {
  recipientAddress: string;
  amountUsdc: number;
  metadata?: {
    streamId?: string;
    message?: string;
    [key: string]: any;
  };
}

export interface PaymentResult {
  txHash: Hash;
  confirmed: boolean;
  receipt?: any;
}

export function useX402Payment() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<Hash | null>(null);
  
  const { data: walletClient } = useWalletClient();
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();

  const sendPayment = async (params: PaymentParams): Promise<PaymentResult> => {
    if (!walletClient || !address || !isConnected) {
      throw new Error('Wallet not connected');
    }

    setIsProcessing(true);
    setError(null);
    setTxHash(null);

    try {
      // Convert amount to USDC (6 decimals)
      const amountInUsdc = parseUnits(params.amountUsdc.toString(), 6);
      
      // Check balance if publicClient is available
      if (publicClient) {
        const balance = await publicClient.readContract({
          address: USDC_ADDRESS as `0x${string}`,
          abi: ERC20_ABI,
          functionName: 'balanceOf',
          args: [address as `0x${string}`],
        });

        if (balance < amountInUsdc) {
          throw new Error('Insufficient USDC balance');
        }
      }
      
      // Encode the transfer function call
      const data = encodeFunctionData({
        abi: ERC20_ABI,
        functionName: 'transfer',
        args: [params.recipientAddress as `0x${string}`, amountInUsdc],
      });

      // Send transaction using wallet client
      const hash = await walletClient.sendTransaction({
        to: USDC_ADDRESS as `0x${string}`,
        data,
        chain: base,
      });

      setTxHash(hash);

      // Wait for transaction confirmation
      let receipt;
      if (publicClient) {
        receipt = await publicClient.waitForTransactionReceipt({
          hash,
          confirmations: 1,
        });
      }

      // Record the payment via API if metadata is provided
      if (params.metadata) {
        await axios.post('/api/tip', {
          ...params.metadata,
          amount: params.amountUsdc,
          signature: hash,
        }).catch(err => {
          console.error('Failed to record payment metadata:', err);
        });
      }

      setIsProcessing(false);
      
      return {
        txHash: hash,
        confirmed: !!receipt,
        receipt,
      };
    } catch (err: any) {
      const errorMessage = err?.message || 'Payment failed';
      setError(errorMessage);
      setIsProcessing(false);
      throw new Error(errorMessage);
    }
  };

  const reset = () => {
    setError(null);
    setTxHash(null);
    setIsProcessing(false);
  };

  return {
    sendPayment,
    isProcessing,
    error,
    txHash,
    reset,
    isConnected,
  };
}
