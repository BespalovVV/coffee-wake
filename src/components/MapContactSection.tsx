import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';

export function MapContactSection() {
  return (
    <section id="map" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <MapPin size={15} />
            <span>Расположение и контакты</span>
          </span>
          <h2 className="section-title">Ждём вас в гости</h2>
          <p className="section-subtitle">
            Заходите за утренним капучино, десертом к чаю или просто отдохнуть на летней веранде.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-list">
              <div className="contact-row">
                <span className="contact-row-icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <div>
                  <div className="contact-row-label">Адрес кофейни</div>
                  <div className="contact-row-value">{CAFE_INFO.fullAddress}</div>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row-icon" aria-hidden="true">
                  <Clock size={20} />
                </span>
                <div>
                  <div className="contact-row-label">Время работы</div>
                  <div className="contact-row-value">{CAFE_INFO.workingHours}</div>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row-icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <div className="contact-row-label">Телефон</div>
                  <a href={CAFE_INFO.phoneHref} className="contact-row-value">
                    {CAFE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={CAFE_INFO.yandexRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <Navigation size={16} />
                <span>Построить маршрут</span>
              </a>
              <a
                href={CAFE_INFO.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <span>Открыть в Яндекс Картах</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>

          <div className="map-frame-wrap">
            <iframe
              title="Coffee Wake на Яндекс Картах — Талдом, мкр. Юбилейный, 19"
              src={CAFE_INFO.yandexMapWidgetUrl}
              className="map-iframe"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
