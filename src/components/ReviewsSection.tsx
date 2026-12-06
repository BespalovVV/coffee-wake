import { ExternalLink, MessageSquareHeart, Star } from 'lucide-react';
import { useState } from 'react';
import { CAFE_INFO } from '../data/cafeInfo';
import { useReviews } from '../hooks/useReviews';

type ReviewsViewMode = 'cards' | 'widget';

export function ReviewsSection() {
  const { reviews, source, rating, ratingsCount, reviewsCount, widgetUrl } =
    useReviews();
  const [viewMode, setViewMode] = useState<ReviewsViewMode>('cards');
  const [visibleCount, setVisibleCount] = useState<number>(6);

  const displayedReviews = reviews.slice(0, visibleCount);

  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <MessageSquareHeart size={15} />
            <span>Отзывы гостей из Яндекс Карт</span>
          </span>
          <h2 className="section-title">Что говорят наши гости</h2>
          <p className="section-subtitle">
            Реальные отзывы посетителей Coffee Wake с Яндекс Карт. Вы можете
            посмотреть карточки или переключиться на живой виджет Яндекс Карт.
          </p>
        </div>

        <div className="reviews-summary">
          <div className="reviews-score-box">
            <span className="reviews-score-num">{rating.toFixed(1)}</span>
            <div>
              <div className="review-stars" aria-label={`Оценка ${rating} из 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="#d99b52" color="#d99b52" />
                ))}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                {ratingsCount} оценок · {reviewsCount} отзывов на Яндекс Картах
                {source === 'yandex-api' ? ' · синхронизировано по API' : ''}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div className="reviews-mode-switch" role="tablist" aria-label="Режим отображения отзывов">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'cards'}
                className={`mode-btn ${viewMode === 'cards' ? 'mode-btn--active' : ''}`}
                onClick={() => setViewMode('cards')}
              >
                Карточки отзывов
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'widget'}
                className={`mode-btn ${viewMode === 'widget' ? 'mode-btn--active' : ''}`}
                onClick={() => setViewMode('widget')}
              >
                Живой виджет Яндекс
              </button>
            </div>

            <a
              href={CAFE_INFO.yandexReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
              style={{ minHeight: 40, padding: '8px 16px', fontSize: 13 }}
            >
              <span>Оставить отзыв</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {viewMode === 'cards' ? (
          <>
            <div className="reviews-grid">
              {displayedReviews.map((review) => (
                <article key={review.id} className="review-card">
                  <div className="review-head">
                    <div>
                      <div className="review-author">{review.author}</div>
                      <div className="review-date">{review.date}</div>
                    </div>
                    <div className="review-stars" aria-label={`Оценка ${review.rating} из 5`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#d99b52" color="#d99b52" />
                      ))}
                    </div>
                  </div>
                  <p className="review-text">«{review.text}»</p>
                </article>
              ))}
            </div>

            {visibleCount < reviews.length && (
              <div style={{ marginTop: 24, textAlign: 'center' }}>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => setVisibleCount(reviews.length)}
                >
                  Показать ещё отзывы ({reviews.length - visibleCount})
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="yandex-widget-wrap">
            <iframe
              title="Отзывы о кофейне Coffee Wake на Яндекс Картах"
              src={widgetUrl}
              className="yandex-reviews-iframe"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  );
}
