'use client';
import { useCallback, useState } from 'react';
import type { Product } from '@/types/product';
import { Sneaker } from './Sneaker';

interface Props {
  product: Product;
  className?: string;
  priority?: boolean;
}

/**
 * Фото товара из /public/images/products/<id>.webp.
 * Если файла нет — показываем векторную заглушку.
 */
export function ProductImage({ product, className = '', priority }: Props) {
  const [failed, setFailed] = useState(false);
  // onError мог сработать до гидрации — проверяем уже загруженную картинку
  const ref = useCallback((el: HTMLImageElement | null) => {
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <Sneaker
        palette={product.palette}
        high={product.high}
        title={`${product.brand} ${product.name}`}
        className={className}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={`/images/products/${product.id}.webp`}
      alt={`${product.brand} ${product.name}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`aspect-[7/4] object-contain ${className}`}
    />
  );
}
