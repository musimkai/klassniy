'use client';
import { useEffect, useState } from 'react';
import { Check, Heart, Plus, ThumbsUp, X } from 'lucide-react';
import type { Product } from '@/types/product';
import { Sneaker } from '@/components/ui/Sneaker';
import { Price } from '@/components/ui/Price';
import { IconButton } from '@/components/ui/IconButton';
import { SizePicker } from './SizePicker';
import { useCart } from '@/store/cart';
import { useFavorites } from '@/store/favorites';
import { useLiked } from '@/store/liked';
import { useUI } from '@/store/ui';
import { useHydrated } from '@/lib/useHydrated';

export function ProductCard({ product }: { product: Product }) {
  const hydrated = useHydrated();
  const [picking, setPicking] = useState(false);
  const [added, setAdded] = useState(false);

  const add = useCart((s) => s.add);
  const isFav = useFavorites((s) => s.ids.includes(product.id));
  const toggleFav = useFavorites((s) => s.toggle);
  const isLiked = useLiked((s) => s.ids.includes(product.id));
  const toggleLiked = useLiked((s) => s.toggle);
  const { openQuickView, bumpCart } = useUI();

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(t);
  }, [added]);

  const fav = hydrated && isFav;
  const liked = hydrated && isLiked;

  return (
    <article className="group relative overflow-hidden rounded-card border border-line bg-surface transition-colors duration-200 hover:bg-surface-2">
      <div className="absolute right-3 top-3 z-10 flex gap-1">
        <IconButton label={fav ? 'Убрать из избранного' : 'В избранное'} active={fav} onClick={() => toggleFav(product.id)}>
          <Heart size={20} strokeWidth={1.5} className={fav ? 'fill-accent text-accent' : ''} />
        </IconButton>
        <IconButton label={liked ? 'Убрать из понравившегося' : 'Мне нравится'} active={liked} onClick={() => toggleLiked(product.id)}>
          <ThumbsUp size={20} strokeWidth={1.5} className={liked ? 'fill-ink text-ink' : ''} />
        </IconButton>
      </div>

      {product.isNew && (
        <span className="absolute left-4 top-4 z-10 rounded-full border border-line px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-muted">
          New
        </span>
      )}

      <button
        type="button"
        onClick={() => openQuickView(product.id)}
        aria-label={`Быстрый просмотр: ${product.brand} ${product.name}`}
        className="flex aspect-[4/3] w-full items-center justify-center px-8 pb-2 pt-10"
      >
        <Sneaker
          palette={product.palette}
          high={product.high}
          className="w-full drop-shadow-[0_14px_16px_rgba(0,0,0,.45)] transition-transform duration-300 [transition-timing-function:var(--ease)] group-hover:-translate-y-1.5 group-hover:-rotate-2"
        />
      </button>

      <div className="flex items-end justify-between gap-3 px-5 pb-5">
        <div className="min-w-0">
          <h3 className="truncate text-base font-medium text-ink">
            {product.brand} {product.name}
          </h3>
          <Price value={product.price} old={product.oldPrice} className="mt-1 text-[22px]" />
        </div>
        <button
          type="button"
          onClick={() => setPicking((v) => !v)}
          aria-label={picking ? 'Закрыть выбор размера' : `Добавить в корзину: ${product.name}`}
          aria-expanded={picking}
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
            added
              ? 'border-accent bg-accent text-white'
              : 'border-line text-ink hover:border-accent hover:text-accent'
          }`}
        >
          {added ? <Check size={20} /> : picking ? <X size={20} strokeWidth={1.5} /> : <Plus size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {picking && (
        <div className="absolute inset-x-0 bottom-0 z-20 rounded-t-card border-t border-line bg-surface-2/95 p-4 backdrop-blur modal-in">
          <p className="mb-3 text-xs text-muted">Выберите размер (EU)</p>
          <SizePicker
            sizes={product.sizes}
            onPick={(size) => {
              add(product.id, size);
              bumpCart();
              setPicking(false);
              setAdded(true);
            }}
          />
        </div>
      )}
    </article>
  );
}
