'use client';
import { ShoppingBag, X } from 'lucide-react';
import { Sneaker } from '@/components/ui/Sneaker';
import { Price } from '@/components/ui/Price';
import { getProduct } from '@/lib/products';
import { useUI } from '@/store/ui';

interface Props {
  ids: string[];
  onRemove: (id: string) => void;
  extra?: (id: string) => React.ReactNode;
}

/** Сетка мини-карточек для «Избранного» и «Понравившегося» */
export function SavedList({ ids, onRemove, extra }: Props) {
  const openQuickView = useUI((s) => s.openQuickView);
  return (
    <ul className="grid grid-cols-2 gap-3 py-2">
      {ids.map((id) => {
        const p = getProduct(id);
        if (!p) return null;
        return (
          <li key={id} className="relative overflow-hidden rounded-card border border-line bg-surface-2">
            <button
              type="button"
              onClick={() => onRemove(id)}
              aria-label={`Убрать ${p.name}`}
              className="absolute right-2 top-2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink"
            >
              <X size={16} strokeWidth={1.5} />
            </button>
            <div className="px-4 pb-1 pt-8"><Sneaker palette={p.palette} high={p.high} className="w-full" /></div>
            <div className="px-4 pb-4">
              <h3 className="truncate text-sm font-medium">{p.brand} {p.name}</h3>
              <Price value={p.price} className="text-sm" />
              <button
                type="button"
                onClick={() => openQuickView(id)}
                className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-full border border-line text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <ShoppingBag size={14} strokeWidth={1.5} /> В корзину
              </button>
              {extra?.(id)}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
