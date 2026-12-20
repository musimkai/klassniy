import { describe, expect, it, beforeAll } from 'vitest';
import { formatPrice } from '@/lib/format';
import { cartCount, cartTotal, filterProducts, products, sortProducts } from '@/lib/products';

describe('format', () => {
  it('форматирует цену', () => {
    expect(formatPrice(14990).replace(/\u00a0/g, ' ')).toBe('14 990 ₽');
  });
});

describe('products', () => {
  it('фильтрует по категории и запросу', () => {
    expect(filterProducts(products, 'running', '').every((p) => p.category === 'running')).toBe(true);
    expect(filterProducts(products, 'all', 'jordan').map((p) => p.id)).toEqual(['jordan-1-mid']);
  });
  it('сортирует по цене', () => {
    const asc = sortProducts(products, 'price-asc').map((p) => p.price);
    expect([...asc].sort((a, b) => a - b)).toEqual(asc);
  });
  it('считает корзину', () => {
    const items = [
      { productId: 'af1-07', size: 42, qty: 2 },
      { productId: 'air-max-90', size: 41, qty: 1 },
    ];
    expect(cartCount(items)).toBe(3);
    expect(cartTotal(items)).toBe(14990 * 2 + 16990);
  });
});

describe('stores', () => {
  beforeAll(() => {
    const mem = new Map<string, string>();
    (globalThis as any).localStorage = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => void mem.set(k, v),
      removeItem: (k: string) => void mem.delete(k),
    };
  });

  it('корзина: добавление, количество, удаление', async () => {
    const { useCart } = await import('@/store/cart');
    const s = useCart.getState();
    s.add('af1-07', 42);
    s.add('af1-07', 42);
    s.add('af1-07', 40);
    expect(useCart.getState().items).toHaveLength(2);
    expect(useCart.getState().items[0].qty).toBe(2);
    useCart.getState().setQty('af1-07', 42, 0);
    expect(useCart.getState().items).toHaveLength(1);
    useCart.getState().remove('af1-07', 40);
    expect(useCart.getState().items).toHaveLength(0);
  });

  it('избранное и понравившееся независимы', async () => {
    const { useFavorites } = await import('@/store/favorites');
    const { useLiked } = await import('@/store/liked');
    useFavorites.getState().toggle('jordan-1-mid');
    expect(useFavorites.getState().ids).toEqual(['jordan-1-mid']);
    expect(useLiked.getState().ids).toEqual([]);
    useFavorites.getState().toggle('jordan-1-mid');
    expect(useFavorites.getState().ids).toEqual([]);
  });
});
