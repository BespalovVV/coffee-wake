import { CAFE_INFO } from '../data/cafeInfo';
import { BrandMarkIcon } from './icons/BrandIcons';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <BrandMarkIcon size={34} />
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>{CAFE_INFO.name}</strong> ·{' '}
              {CAFE_INFO.fullAddress}
            </div>
          </div>
          <div>
            {CAFE_INFO.workingHours} ·{' '}
            <a
              href={CAFE_INFO.phoneHref}
              style={{ color: 'var(--accent-sage-dark)', fontWeight: 600, textDecoration: 'none' }}
            >
              {CAFE_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <p className="footer-legal">
          Информация на сайте носит исключительно справочный и ознакомительный характер и ни при
          каких условиях не является публичной офертой, определяемой положениями статьи 437
          Гражданского кодекса Российской Федерации. Цены, ассортимент, граммовка, наличие товаров,
          а также внешний вид блюд, десертов и напитков могут отличаться от представленных на
          фотографиях и в меню на сайте. Актуальную информацию уточняйте непосредственно в кофейне.
        </p>
      </div>
    </footer>
  );
}
