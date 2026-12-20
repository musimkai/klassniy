import { create } from 'zustand';

export type DrawerName = 'cart' | 'favorites' | 'liked' | null;

interface UIState {
  drawer: DrawerName;
  quickViewId: string | null;
  query: string;
  cartBump: number;
  openDrawer: (d: Exclude<DrawerName, null>) => void;
  closeDrawer: () => void;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;
  setQuery: (q: string) => void;
  bumpCart: () => void;
}

export const useUI = create<UIState>((set) => ({
  drawer: null,
  quickViewId: null,
  query: '',
  cartBump: 0,
  openDrawer: (drawer) => set({ drawer, quickViewId: null }),
  closeDrawer: () => set({ drawer: null }),
  openQuickView: (quickViewId) => set({ quickViewId, drawer: null }),
  closeQuickView: () => set({ quickViewId: null }),
  setQuery: (query) => set({ query }),
  bumpCart: () => set((s) => ({ cartBump: s.cartBump + 1 })),
}));
