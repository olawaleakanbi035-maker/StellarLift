import { create } from 'zustand';
import type { StellarWallet } from './stellar';

interface AppState {
  wallet: StellarWallet | null;
  isConnecting: boolean;
  setWallet: (wallet: StellarWallet | null) => void;
  setIsConnecting: (isConnecting: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  wallet: null,
  isConnecting: false,
  setWallet: (wallet) => set({ wallet }),
  setIsConnecting: (isConnecting) => set({ isConnecting }),
}));
