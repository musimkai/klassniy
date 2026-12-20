import { ArrowRight, Headphones, ShieldCheck, Truck } from 'lucide-react';
import { ProductImage } from '@/components/ui/ProductImage';
import { getProduct } from '@/lib/products';

const ITEMS = [
  { icon: Truck, title: 'Быстрая доставка', text: 'по всей России' },
  { icon: ShieldCheck, title: 'Оригинальная продукция', text: 'с гарантией' },
  { icon: Headphones, title: 'Поддержка 24/7', text: 'всегда на связи' },
];

export function Features() {
  const p = getProduct('af1-07');
  return (
    <section aria-label="Преимущества" className="container-x pb-16 md:pb-20">
      <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-center">
        <ul className="grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={`flex items-center gap-4 ${i > 0 ? 'sm:border-l sm:border-line sm:pl-6' : ''}`}>
              <Icon size={30} strokeWidth={1.25} className="shrink-0 text-accent" aria-hidden />
              <p className="text-sm leading-snug text-muted">
                <span className="block text-ink">{title}</span>
                {text}
              </p>
            </li>
          ))}
        </ul>
        <a
          href="#catalog"
          className="group relative flex h-24 items-center justify-between overflow-hidden rounded-card border border-line bg-surface px-8 transition-colors hover:bg-surface-2"
        >
          {p && <ProductImage product={p} className="absolute -left-6 top-1/2 w-44 -translate-y-1/2 opacity-30 -rotate-6" />}
          <span className="relative ml-auto mr-6 text-lg font-medium">Будь в движении</span>
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white transition-transform group-hover:translate-x-1">
            <ArrowRight size={20} />
          </span>
        </a>
      </div>
    </section>
  );
}
