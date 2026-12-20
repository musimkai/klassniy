import { Logo } from '@/components/ui/Logo';

export function Footer() {
  return (
    <footer id="contacts" className="border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Кроссовки для тех, кто всегда в движении. Оригинальная продукция, быстрая доставка, поддержка 24/7.
          </p>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold text-ink">Навигация</h3>
          <ul className="space-y-3 text-sm text-muted">
            <li><a className="hover:text-ink" href="#catalog">Каталог</a></li>
            <li><a className="hover:text-ink" href="#about">О нас</a></li>
            <li><a className="hover:text-ink" href="#delivery">Доставка</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold text-ink">Контакты</h3>
          <ul className="space-y-3 text-sm text-muted">
            <li><a className="hover:text-ink" href="tel:+78000000000">8 800 000-00-00</a></li>
            <li><a className="hover:text-ink" href="mailto:hello@sneaks.example">hello@sneaks.example</a></li>
            <li>Ежедневно, 24/7</li>
          </ul>
          <div className="mt-6 flex gap-5 text-sm text-muted">
            <a className="hover:text-ink" href="#contacts">Telegram</a>
            <a className="hover:text-ink" href="#contacts">VK</a>
            <a className="hover:text-ink" href="#contacts">Instagram</a>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex h-14 items-center justify-between text-xs text-dim">
          <span>© 2026 SNEAKS</span>
          <span>Все права защищены</span>
        </div>
      </div>
    </footer>
  );
}
