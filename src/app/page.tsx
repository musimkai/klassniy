import { Hero } from '@/components/hero/Hero';
import { Catalog } from '@/components/catalog/Catalog';
import { Features } from '@/components/features/Features';
import { About } from '@/components/features/About';
import { Delivery } from '@/components/features/Delivery';
import { products } from '@/lib/products';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: `${p.brand} ${p.name}`,
      brand: { '@type': 'Brand', name: p.brand },
      offers: { '@type': 'Offer', price: p.price, priceCurrency: 'RUB', availability: 'https://schema.org/InStock' },
    },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Catalog />
      <Features />
      <About />
      <Delivery />
    </>
  );
}
