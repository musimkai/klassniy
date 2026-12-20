import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types/product';

interface CartState {
  items: CartItem[];
  add: (productId: string, size: number) => void;
  remove: (productId: string, size: number) => void;
  setQty: (productId: string, size: number, qty: number) => void;
  clear: () => void;
}

const MAX_QTY = 10;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (productId, size) =>
        set((s) => {
          const found = s.items.find((i) => i.productId === productId && i.size === size);
          if (found) {
            return {
              items: s.items.map((i) =>
                i === found ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i,
              ),
            };
          }
          return { items: [...s.items, { productId, size, qty: 1 }] };
        }),
      remove: (productId, size) =>
        set((s) => ({
          items: s.items.filter((i) => !(i.productId === productId && i.size === size)),
        })),
      setQty: (productId, size, qty) =>
        set((s) => ({
          items:
            qty <= 0
              ? s.items.filter((i) => !(i.productId === productId && i.size === size))
              : s.items.map((i) =>
                  i.productId === productId && i.size === size
                    ? { ...i, qty: Math.min(MAX_QTY, qty) }
                    : i,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: 'sneaks-cart' },
  ),
);
