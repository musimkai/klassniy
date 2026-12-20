'use client';
import { useMemo, useState } from 'react';
import { ProductCard } from './ProductCard';
import {
  CATEGORY_LABELS,
  SORT_LABELS,
  filterProducts,
  products,
  sortProducts,
  type CategoryFilter,
  type SortKey,
} from '@/lib/products';
import { useUI } from '@/store/ui';

const PAGE = 8;

export function Catalog() {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [sort, setSort] = useState<SortKey>('popular');
  const [shown, setShown] = useState(PAGE);
  const { query, setQuery } = useUI();

  const list = useMemo(
    () => sortProducts(filterProducts(products, category, query), sort),
    [category, query, sort],
  );

  return (
    <section id="catalog" className="container-x py-16 md:py-20">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[28px] font-semibold md:text-4xl">Каталог</h2>
        <div className="flex flex-wrap items-center gap-3">
          <div role="group" aria-label="Категория" className="flex flex-wrap gap-2">
            {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => { setCategory(c); setShown(PAGE); }}
                className={`h-9 rounded-full border px-4 text-sm transition-colors duration-200 ${
                  category === c
                    ? 'border-ink bg-ink text-bg'
                    : 'border-line text-muted hover:border-muted hover:text-ink'
                }`}
              >
                {CATEGORY_LABELS[c]}
              </button>
            ))}
          </div>
          <label className="sr-only" htmlFor="sort">Сортировка</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-9 rounded-full border border-line bg-surface px-4 text-sm text-muted focus:outline-none"
          >
            {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
              <option key={k} value={k}>{SORT_LABELS[k]}</option>
            ))}
          </select>
        </div>
      </div>

      {query && (
        <p className="mb-6 text-sm text-muted">
          Поиск: «{query}» ·{' '}
          <button type="button" className="text-ink underline underline-offset-4" onClick={() => setQuery('')}>
            сбросить
          </button>
        </p>
      )}

      {list.length === 0 ? (
        <p className="rounded-card border border-line bg-surface py-16 text-center text-muted">
          Ничего не нашлось. Попробуйте другой запрос.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 min-[1200px]:grid-cols-4">
          {list.slice(0, shown).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {shown < list.length && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE)}
            className="h-12 rounded-full border border-line px-9 text-sm font-medium text-ink transition-colors hover:bg-surface-2"
          >
            Показать ещё
          </button>
        </div>
      )}
    </section>
  );
}
