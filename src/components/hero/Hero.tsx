'use client';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Sneaker } from '@/components/ui/Sneaker';
import { Price } from '@/components/ui/Price';
import { HeroArc } from './HeroArc';
import { getProduct } from '@/lib/products';

const SLIDES = ['hoop-mid', 'terrace-og', 'boost-350']
  .map((id) => getProduct(id))
  .filter((p): p is NonNullable<typeof p> => !!p);

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const slide = SLIDES[i];

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Главный баннер"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-b border-line"
    >
      <HeroArc />
      <div className="container-x relative grid min-h-[520px] items-center gap-6 py-12 md:min-h-[560px] md:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10">
          <h1 className="text-[44px] font-bold leading-[1.05] tracking-tight md:text-[72px] xl:text-[76px]">
            <span className="block text-ink">Кроссовки</span>
            <span className="block text-muted">для твоего стиля</span>
          </h1>
          <p className="mt-5 text-[17px] text-muted md:text-[22px]">Комфорт. Дизайн. Движение.</p>
          <Button
            className="mt-9 h-14 px-9 text-base"
            onClick={() => document.getElementById('catalog')?.scrollIntoView()}
          >
            Перейти в каталог <ArrowRight size={18} strokeWidth={2} />
          </Button>
          <div className="mt-10 flex gap-3" role="tablist" aria-label="Слайды">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === i}
                aria-label={`Слайд ${idx + 1}: ${s.name}`}
                onClick={() => setI(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === i ? 'w-6 bg-accent' : 'w-2 bg-dim hover:bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative flex min-h-[300px] items-center justify-center md:min-h-[440px]">
          <div
            aria-hidden
            className="absolute bottom-6 left-1/2 h-24 w-[110%] -translate-x-1/2 rounded-[50%] bg-gradient-to-b from-[#26262a] to-transparent"
          />
          <div key={slide.id} className="slide-in relative w-full max-w-[640px]">
            <div className="float">
              <Sneaker palette={slide.palette} high={slide.high} title={`${slide.brand} ${slide.name}`} className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.5)]" />
            </div>
            <div className="absolute bottom-0 right-2 rounded-full border border-line bg-bg/70 px-4 py-2 text-sm text-muted backdrop-blur">
              {slide.brand} {slide.name} · <Price value={slide.price} className="text-sm" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
