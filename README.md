# CreatorTipStream

A Base Mini App that enables Farcaster creators to receive crypto-native tips during live streams using x402 payments.

## Features

- **Live Tip Jar**: Seamless in-stream tipping with x402 payments on Base
- **Frame-Based Streaming**: Embedded live streams and tipping within Farcaster Frames
- **Supporter Recognition**: Highlights top tippers and active supporters
- **Social Amplification**: Automatic notifications and easy sharing across Farcaster
- **Wallet Connect**: Full wallet integration with OnchainKit (Coinbase Wallet, MetaMask, WalletConnect)
- **Dark/Light Mode**: Theme toggle with smooth transitions and persistent preferences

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
cp .env.example .env.local
```

Then update `.env.local` with your actual values:
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Get from https://portal.cdp.coinbase.com/
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`: Get from https://cloud.walletconnect.com/

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/
│   ├── Providers.tsx          # Wagmi, OnchainKit and React Query providers
│   ├── ConnectWallet.tsx      # OnchainKit wallet connection component
│   ├── ThemeProvider.tsx      # Dark/Light mode theme provider
│   ├── ThemeToggle.tsx        # Theme toggle button
│   ├── LiveStreamCard.tsx     # Live stream display card
│   ├── TipInterface.tsx       # Tipping modal interface
│   └── CreatorDashboard.tsx   # Creator earnings dashboard
├── layout.tsx                 # Root layout with metadata
├── page.tsx                   # Main application page
└── globals.css                # Global styles with theme support
lib/
└── wagmi.ts                   # Wagmi configuration with wallet connectors
```

## Key Features Implementation

### Wallet Connection
The app uses OnchainKit's wallet components with wagmi for comprehensive wallet support:
- **Coinbase Wallet**: Smart Wallet with social login
- **MetaMask**: Browser extension and mobile app
- **WalletConnect**: Universal protocol for 300+ wallets
- **Identity Display**: ENS/Basename resolution, avatar, and balance
- **Wallet Dropdown**: Quick access to wallet settings and disconnect

### Theme System
Fully implemented dark/light mode with:
- **Persistent Preferences**: Theme choice saved to localStorage
- **Smooth Transitions**: Animated theme switching
- **Optimized Colors**: Carefully chosen palettes for both modes
- **Glass Morphism**: Theme-aware glassmorphic UI elements
- **SSR Compatible**: Proper hydration without flash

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
