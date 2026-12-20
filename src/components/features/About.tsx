const FACTS = [
  { n: '12+', t: 'моделей в каталоге' },
  { n: '100%', t: 'оригинальная продукция' },
  { n: '24/7', t: 'поддержка покупателей' },
];

export function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="text-[28px] font-semibold md:text-4xl">О нас</h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            SNEAKS — магазин кроссовок без лишнего шума. Мы отбираем модели, в которых удобно двигаться и которые
            выглядят аккуратно в любой день недели. Никакой суеты — только комфорт, дизайн и движение.
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-4">
          {FACTS.map((f) => (
            <div key={f.t} className="rounded-card border border-line bg-surface p-5">
              <dt className="tabular text-2xl font-semibold text-ink md:text-3xl">{f.n}</dt>
              <dd className="mt-2 text-xs leading-snug text-muted md:text-sm">{f.t}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
