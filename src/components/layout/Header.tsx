'use client';
import { useEffect, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, ThumbsUp, User, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { IconButton } from '@/components/ui/IconButton';
import { Badge } from '@/components/ui/Badge';
import { useCart } from '@/store/cart';
import { useFavorites } from '@/store/favorites';
import { useLiked } from '@/store/liked';
import { useUI } from '@/store/ui';
import { cartCount } from '@/lib/products';
import { useHydrated } from '@/lib/useHydrated';

export const NAV = [
  { id: 'catalog', label: 'Каталог' },
  { id: 'about', label: 'О нас' },
  { id: 'delivery', label: 'Доставка' },
  { id: 'contacts', label: 'Контакты' },
] as const;

export function Header() {
  const hydrated = useHydrated();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('catalog');
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const cart = useCart((s) => cartCount(s.items));
  const favs = useFavorites((s) => s.ids.length);
  const liked = useLiked((s) => s.ids.length);
  const { openDrawer, cartBump, query, setQuery } = useUI();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const count = (n: number) => (hydrated && n > 0 ? n : 0);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <a href="#top" aria-label="SNEAKS — на главную">
          <Logo />
        </a>

        <nav aria-label="Основная навигация" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative block py-2 text-sm transition-colors duration-200 ${
                    active === n.id ? 'font-medium text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-0 -bottom-[1px] h-0.5 bg-accent transition-transform duration-300 ${
                      active === n.id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <div
            className={`hidden items-center overflow-hidden rounded-full bg-surface-2 transition-all duration-300 md:flex ${
              searchOpen ? 'mr-1 w-52 px-4' : 'w-0'
            }`}
          >
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') document.getElementById('catalog')?.scrollIntoView();
                if (e.key === 'Escape') setSearchOpen(false);
              }}
              placeholder="Найти модель"
              aria-label="Поиск по каталогу"
              tabIndex={searchOpen ? 0 : -1}
              className="h-10 w-full bg-transparent text-sm text-ink placeholder:text-dim focus:outline-none"
            />
          </div>
          <IconButton
            label="Поиск"
            className="hidden md:inline-flex"
            onClick={() => {
              setSearchOpen((v) => !v);
              if (searchOpen) setQuery('');
            }}
          >
            <Search size={22} strokeWidth={1.5} />
          </IconButton>
          <IconButton label="Избранное" className="hidden md:inline-flex" onClick={() => openDrawer('favorites')}>
            <Heart size={22} strokeWidth={1.5} />
            {count(favs) > 0 && (
              <span className="absolute -right-0.5 -top-0.5"><Badge>{favs}</Badge></span>
            )}
          </IconButton>
          <IconButton label="Понравившееся" className="hidden md:inline-flex" onClick={() => openDrawer('liked')}>
            <ThumbsUp size={22} strokeWidth={1.5} />
            {count(liked) > 0 && (
              <span className="absolute -right-0.5 -top-0.5"><Badge>{liked}</Badge></span>
            )}
          </IconButton>
          <IconButton label="Корзина" onClick={() => openDrawer('cart')}>
            <ShoppingBag size={22} strokeWidth={1.5} />
            {count(cart) > 0 && (
              <span key={cartBump} className="bump absolute -right-0.5 -top-0.5">
                <Badge tone="accent">{cart}</Badge>
              </span>
            )}
          </IconButton>
          <IconButton label="Профиль" className="hidden md:inline-flex">
            <User size={22} strokeWidth={1.5} />
          </IconButton>
          <IconButton
            label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="md:hidden"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </IconButton>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-bg/95 backdrop-blur-xl md:hidden">
          <nav aria-label="Мобильная навигация" className="container-x flex flex-col py-4">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base text-muted hover:text-ink"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-2 flex gap-3 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => { setMenuOpen(false); openDrawer('favorites'); }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line py-3 text-sm text-ink"
              >
                <Heart size={18} strokeWidth={1.5} /> Избранное {count(favs) > 0 && `(${favs})`}
              </button>
              <button
                type="button"
                onClick={() => { setMenuOpen(false); openDrawer('liked'); }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line py-3 text-sm text-ink"
              >
                <ThumbsUp size={18} strokeWidth={1.5} /> Нравится {count(liked) > 0 && `(${liked})`}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
