'use client';

import {
  ConnectWallet as OnchainKitConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';
import {
  Address,
  Avatar,
  Name,
  Identity,
  EthBalance,
} from '@coinbase/onchainkit/identity';

export function ConnectWallet() {
  return (
    <Wallet>
      <OnchainKitConnectWallet className="bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-all duration-200 shadow-card hover:shadow-elevate">
        <Avatar className="h-6 w-6" />
        <Name />
      </OnchainKitConnectWallet>
      <WalletDropdown>
        <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
          <Avatar />
          <Name />
          <Address />
          <EthBalance />
        </Identity>
        <WalletDropdownDisconnect />
      </WalletDropdown>
    </Wallet>
  );
}
