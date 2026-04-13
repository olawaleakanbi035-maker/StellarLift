export interface StellarWallet {
  publicKey: string;
  connected: boolean;
}

export async function connectWallet(): Promise<StellarWallet | null> {
  console.log('Stellar wallet connection not yet implemented');
  return null;
}

export async function disconnectWallet(): Promise<void> {
  console.log('Stellar wallet disconnection not yet implemented');
}

export function getNetworkConfig(network: 'testnet' | 'mainnet') {
  return {
    network:
      network === 'testnet'
        ? 'Test SDF Network ; 2022'
        : 'Public SDF Network ; 2022',
    rpcUrl:
      network === 'testnet'
        ? 'https://soroban-testnet.stellar.org'
        : 'https://soroban-rpc.stellar.org',
  };
}

export async function createStreamingPayment(
  source: string,
  destination: string,
  amount: string,
  interval: number
) {
  console.log('Creating streaming payment:', {
    source,
    destination,
    amount,
    interval,
  });
  return { success: true, transactionId: 'placeholder' };
}

export async function getAccountBalance(publicKey: string): Promise<string> {
  console.log('Getting balance for:', publicKey);
  return '0';
}
