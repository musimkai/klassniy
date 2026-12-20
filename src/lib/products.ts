import data from '@/data/products.json';
import type { CartItem, Category, Product } from '@/types/product';

export const products = data as Product[];

export type CategoryFilter = 'all' | Category;
export type SortKey = 'popular' | 'new' | 'price-asc' | 'price-desc';

export const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: 'Все',
  lifestyle: 'Lifestyle',
  running: 'Бег',
  basketball: 'Баскетбол',
};

export const SORT_LABELS: Record<SortKey, string> = {
  popular: 'Популярные',
  new: 'Новинки',
  'price-asc': 'Дешевле',
  'price-desc': 'Дороже',
};

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function filterProducts(list: Product[], category: CategoryFilter, query: string): Product[] {
  const q = query.trim().toLowerCase();
  return list.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      (!q || `${p.brand} ${p.name}`.toLowerCase().includes(q)),
  );
}

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'new':
      return copy.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.likes - a.likes);
    default:
      return copy.sort((a, b) => b.likes - a.likes);
  }
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((n, i) => n + i.qty, 0);
}

export function cartTotal(items: CartItem[], list: Product[] = products): number {
  return items.reduce((sum, i) => {
    const p = list.find((x) => x.id === i.productId);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}
