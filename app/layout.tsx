import type { Metadata } from "next";
import { Providers } from "./components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "CreatorTipStream - Crypto Tip Jar for Farcaster Live Streams",
  description: "Enables Farcaster creators to receive crypto-native tips during live streams using x402 payments on Base",
  openGraph: {
    title: "CreatorTipStream",
    description: "Crypto Tip Jar for Farcaster Live Streams on Base",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
