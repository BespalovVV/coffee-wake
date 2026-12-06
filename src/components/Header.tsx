import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { CAFE_INFO } from '../data/cafeInfo';
import { BrandMarkIcon } from './icons/BrandIcons';

const NAV_LINKS = [
  { href: '#menu', label: 'Меню' },
  { href: '#gallery', label: 'Интерьер и веранда' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#map', label: 'Как добраться' },
];

export function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleLinkClick = () => {
    setIsDrawerOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-logo" aria-label="Coffee Wake — на главную">
          <span className="brand-mark">
            <BrandMarkIcon size={38} />
          </span>
          <span className="brand-text">
            <span className="brand-name">{CAFE_INFO.name}</span>
            <span className="brand-place">{CAFE_INFO.address}</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={CAFE_INFO.phoneHref} className="header-phone">
            <Phone size={15} />
            <span>{CAFE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            className="burger-btn"
            aria-label={isDrawerOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isDrawerOpen}
            onClick={() => setIsDrawerOpen((prev) => !prev)}
          >
            {isDrawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isDrawerOpen && (
        <nav className="mobile-drawer" aria-label="Мобильная навигация">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-drawer-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <a
            href={CAFE_INFO.phoneHref}
            className="mobile-drawer-link"
            onClick={handleLinkClick}
          >
            Позвонить: {CAFE_INFO.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
