const STEPS = [
  { n: '01', t: 'Выберите модель', d: 'Найдите пару в каталоге и укажите размер.' },
  { n: '02', t: 'Оформите заказ', d: 'Добавьте в корзину — мы подтвердим заказ в тот же день.' },
  { n: '03', t: 'Получите по России', d: 'Курьером или в пункте выдачи, 1–5 дней. Примерка и возврат 14 дней.' },
];

export function Delivery() {
  return (
    <section id="delivery" className="border-t border-line">
      <div className="container-x py-16 md:py-24">
        <h2 className="text-[28px] font-semibold md:text-4xl">Доставка</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-card border border-line bg-surface p-6">
              <span className="tabular text-sm text-dim">{s.n}</span>
              <h3 className="mt-4 text-lg font-medium">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
