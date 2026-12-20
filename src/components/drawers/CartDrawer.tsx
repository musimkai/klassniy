'use client';
import { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Drawer, EmptyState } from './Drawer';
import { Sneaker } from '@/components/ui/Sneaker';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { useCart } from '@/store/cart';
import { useUI } from '@/store/ui';
import { cartTotal, getProduct } from '@/lib/products';
import { useHydrated } from '@/lib/useHydrated';

export function CartDrawer() {
  const hydrated = useHydrated();
  const { drawer, closeDrawer } = useUI();
  const { items, setQty, remove, clear } = useCart();
  const [done, setDone] = useState(false);
  const list = hydrated ? items : [];

  return (
    <Drawer
      open={drawer === 'cart'}
      onClose={closeDrawer}
      title="Корзина"
      footer={
        list.length > 0 && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-muted">Итого</span>
              <Price value={cartTotal(list)} className="text-2xl" />
            </div>
            {done ? (
              <p className="text-center text-sm text-muted">
                Спасибо! Онлайн-оформление и оплата появятся в следующей версии.
              </p>
            ) : (
              <Button className="w-full" onClick={() => { setDone(true); setTimeout(() => { clear(); setDone(false); }, 2500); }}>
                Оформить заказ
              </Button>
            )}
          </div>
        )
      }
    >
      {list.length === 0 ? (
        <EmptyState text="Корзина пуста" onClose={closeDrawer} />
      ) : (
        <ul className="divide-y divide-line">
          {list.map((i) => {
            const p = getProduct(i.productId);
            if (!p) return null;
            return (
              <li key={`${i.productId}-${i.size}`} className="flex gap-4 py-5">
                <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-xl bg-surface-2 p-2">
                  <Sneaker palette={p.palette} high={p.high} className="w-full" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-medium">{p.brand} {p.name}</h3>
                      <p className="mt-0.5 text-xs text-muted">Размер {i.size}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(i.productId, i.size)}
                      aria-label={`Удалить ${p.name}`}
                      className="text-dim transition-colors hover:text-ink"
                    >
                      <Trash2 size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center rounded-full border border-line">
                      <button type="button" aria-label="Меньше" onClick={() => setQty(i.productId, i.size, i.qty - 1)} className="flex h-8 w-8 items-center justify-center text-muted hover:text-ink">
                        <Minus size={14} />
                      </button>
                      <span className="tabular w-6 text-center text-sm" aria-live="polite">{i.qty}</span>
                      <button type="button" aria-label="Больше" onClick={() => setQty(i.productId, i.size, i.qty + 1)} className="flex h-8 w-8 items-center justify-center text-muted hover:text-ink">
                        <Plus size={14} />
                      </button>
                    </div>
                    <Price value={p.price * i.qty} className="text-base" />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
}
