# CreatorTipStream

A Base Mini App that enables Farcaster creators to receive crypto-native tips during live streams using x402 payments.

## Features

- **Live Tip Jar**: Seamless in-stream tipping with x402 payments on Base
- **Frame-Based Streaming**: Embedded live streams and tipping within Farcaster Frames
- **Supporter Recognition**: Highlights top tippers and active supporters
- **Social Amplification**: Automatic notifications and easy sharing across Farcaster

## Tech Stack

- Next.js 15 with App Router
- React 19
- OnchainKit for Base blockchain integration
- MiniKit for Farcaster social primitives
- x402 for micro-transaction payments
- Tailwind CSS with Coinbase theme

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/
│   ├── Providers.tsx          # OnchainKit and React Query providers
│   ├── ConnectWallet.tsx      # Wallet connection component
│   ├── LiveStreamCard.tsx     # Live stream display card
│   ├── TipInterface.tsx       # Tipping modal interface
│   └── CreatorDashboard.tsx   # Creator earnings dashboard
├── layout.tsx                 # Root layout with metadata
├── page.tsx                   # Main application page
└── globals.css                # Global styles with Coinbase theme
```

## Key Features Implementation

### Tipping Flow
1. Viewer discovers live stream in Farcaster feed
2. Opens stream Frame to watch
3. Connects wallet via OnchainKit
4. Selects tip amount (quick or custom)
5. Confirms transaction (gas-sponsored by Paymaster)
6. Tip processed on Base with x402

### Creator Dashboard
- Real-time earnings tracking
- Active viewer count
- Top tippers leaderboard
- Growth analytics
- One-click "Go Live" functionality

## Base Mini App Integration

- Manifest: `public/.well-known/farcaster.json`
- Chain: Base (8453) / Base Sepolia (84532)
- Payments: x402 micro-transactions
- Social: MiniKit notifications and Frame sharing

## License

MIT
