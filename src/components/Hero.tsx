import { ArrowDownRight, MapPin, Star } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';

export function Hero() {
  return (
    <section id="top" className="hero">
      <img
        src="./images/barista-station.jpg"
        alt=""
        aria-hidden="true"
        className="hero-mobile-bg"
      />
      <div className="hero-mobile-overlay" aria-hidden="true" />
      <div className="container hero-grid" style={{ position: 'relative', zIndex: 2 }}>
        <div>
          <div className="hero-badges">
            <span className="rating-pill">
              <Star size={15} fill="#d99b52" color="#d99b52" />
              <span>
                {CAFE_INFO.rating.toFixed(1)} на Яндекс Картах · {CAFE_INFO.ratingsCount} оценок
              </span>
            </span>
            <span className="address-pill">
              <MapPin size={15} />
              <span>
                {CAFE_INFO.city}, {CAFE_INFO.address}
              </span>
            </span>
          </div>

          <h1 className="hero-title">
            Уютная кофейня, <span>куда хочется возвращаться</span>
          </h1>

          <p className="hero-description">
            Насыщенный кофе на свежем зерне, нежные десерты, летняя деревянная веранда
            и приветливые бариста в самом сердце микрорайона Юбилейный.
          </p>

          <div className="hero-cta">
            <a href="#menu" className="btn btn--primary">
              <span>Смотреть меню</span>
              <ArrowDownRight size={18} />
            </a>
            <a href="#map" className="btn btn--secondary">
              <span>Маршрут на карте</span>
            </a>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-card">
              <span className="hero-meta-label">Режим работы</span>
              <span className="hero-meta-value">{CAFE_INFO.workingHours}</span>
            </div>
            <div className="hero-meta-card">
              <span className="hero-meta-label">Капучино</span>
              <span className="hero-meta-value">от 150 ₽ (250 мл)</span>
            </div>
            <div className="hero-meta-card">
              <span className="hero-meta-label">Посадка</span>
              <span className="hero-meta-value">Зал и летняя веранда</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-frame">
            <img
              src="./images/interior-counter.jpg"
              alt="Интерьер и барная стойка кофейни Coffee Wake в Талдоме"
            />
            <div className="hero-floating-card">
              <div>
                <div className="hero-floating-title">Coffee Wake · Талдом</div>
                <div className="hero-floating-sub">
                  Свежий кофе, десерты, Wi-Fi и розетки
                </div>
              </div>
              <a href="#gallery" className="btn btn--secondary" style={{ minHeight: 38, padding: '8px 14px', fontSize: 13 }}>
                Фото зала
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
