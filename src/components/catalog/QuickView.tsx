'use client';
import { useEffect, useState } from 'react';
import { Heart, ThumbsUp } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Sneaker } from '@/components/ui/Sneaker';
import { Price } from '@/components/ui/Price';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { SizePicker } from './SizePicker';
import { getProduct, CATEGORY_LABELS } from '@/lib/products';
import { useUI } from '@/store/ui';
import { useCart } from '@/store/cart';
import { useFavorites } from '@/store/favorites';
import { useLiked } from '@/store/liked';

export function QuickView() {
  const { quickViewId, closeQuickView, openDrawer, bumpCart } = useUI();
  const product = quickViewId ? getProduct(quickViewId) : undefined;
  const [size, setSize] = useState<number | null>(null);
  const add = useCart((s) => s.add);
  const favs = useFavorites();
  const liked = useLiked();

  useEffect(() => setSize(null), [quickViewId]);

  return (
    <Modal open={!!product} onClose={closeQuickView} label={product ? `${product.brand} ${product.name}` : 'Товар'}>
      {product && (
        <div className="grid md:grid-cols-2">
          <div className="flex items-center justify-center bg-surface-2 p-8 md:rounded-l-panel">
            <Sneaker palette={product.palette} high={product.high} title={`${product.brand} ${product.name}`} className="w-full drop-shadow-[0_20px_24px_rgba(0,0,0,.5)]" />
          </div>
          <div className="flex flex-col p-8">
            <p className="text-xs uppercase tracking-widest text-dim">{CATEGORY_LABELS[product.category]}</p>
            <h2 className="mt-2 text-3xl font-semibold">{product.brand} {product.name}</h2>
            <Price value={product.price} old={product.oldPrice} className="mt-3 text-2xl" />
            <p className="mt-2 text-sm text-muted">{product.likes + (liked.ids.includes(product.id) ? 1 : 0)} человек оценили дизайн</p>

            <p className="mb-3 mt-8 text-sm text-muted">Размер (EU)</p>
            <SizePicker sizes={product.sizes} value={size} onPick={setSize} />

            <div className="mt-auto flex items-center gap-3 pt-8">
              <Button
                className="flex-1"
                disabled={size === null}
                onClick={() => {
                  if (size === null) return;
                  add(product.id, size);
                  bumpCart();
                  openDrawer('cart');
                }}
              >
                {size === null ? 'Выберите размер' : 'В корзину'}
              </Button>
              <IconButton label="В избранное" active={favs.ids.includes(product.id)} className="border border-line" onClick={() => favs.toggle(product.id)}>
                <Heart size={20} strokeWidth={1.5} className={favs.ids.includes(product.id) ? 'fill-accent text-accent' : ''} />
              </IconButton>
              <IconButton label="Мне нравится" active={liked.ids.includes(product.id)} className="border border-line" onClick={() => liked.toggle(product.id)}>
                <ThumbsUp size={20} strokeWidth={1.5} className={liked.ids.includes(product.id) ? 'fill-ink text-ink' : ''} />
              </IconButton>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
