import { CAFE_INFO } from '../data/cafeInfo';
import { YANDEX_SNAPSHOT_REVIEWS } from '../data/reviewsData';
import type { Review } from '../types/cafe';

export interface ReviewsResult {
  reviews: Review[];
  source: 'yandex-api' | 'yandex-snapshot';
  rating: number;
  ratingsCount: number;
  reviewsCount: number;
  widgetUrl: string;
}

interface ExternalYandexReviewDto {
  id?: string | number;
  author?: { name?: string } | string;
  updatedTime?: string;
  date?: string;
  rating?: number;
  text?: string;
}

/**
 * Адаптер для нормализации ответа внешнего API / прокси Яндекс Карт
 * в единую доменную модель Review.
 */
function mapExternalReview(item: ExternalYandexReviewDto, index: number): Review {
  const authorName =
    typeof item.author === 'string'
      ? item.author
      : item.author?.name || 'Гость кофейни';

  return {
    id: String(item.id ?? `api-rev-${index}`),
    author: authorName,
    date: item.date || item.updatedTime || 'Недавно',
    rating: typeof item.rating === 'number' ? item.rating : 5,
    text: item.text || '',
    source: 'yandex-api',
  };
}

/**
 * Сервис получения отзывов из Яндекс Карт.
 *
 * Архитектура:
 * 1. Если задан VITE_YANDEX_REVIEWS_API_URL (серверный/serverless-прокси к API Яндекс Карт),
 *    выполняет запрос с таймаутом 4 секунды.
 * 2. При отсутствии прокси или сетевой ошибке возвращает актуальный срез отзывов
 *    с карточки Coffee Wake на Яндекс Картах, а также URL официального live-виджета
 *    https://yandex.ru/maps-reviews-widget/109193665597?comments.
 */
export async function fetchYandexReviews(signal?: AbortSignal): Promise<ReviewsResult> {
  const apiUrl = import.meta.env.VITE_YANDEX_REVIEWS_API_URL as string | undefined;

  if (apiUrl) {
    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 4000);

      if (signal) {
        signal.addEventListener('abort', () => controller.abort(), { once: true });
      }

      const response = await fetch(
        `${apiUrl}${apiUrl.includes('?') ? '&' : '?'}oid=${CAFE_INFO.yandexOrgId}`,
        { signal: controller.signal }
      );
      window.clearTimeout(timeoutId);

      if (response.ok) {
        const payload = await response.json();
        const rawList: ExternalYandexReviewDto[] = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.reviews)
            ? payload.reviews
            : [];

        const normalized = rawList
          .map(mapExternalReview)
          .filter((review) => review.text.trim().length > 0);

        if (normalized.length > 0) {
          return {
            reviews: normalized,
            source: 'yandex-api',
            rating: Number(payload?.rating) || CAFE_INFO.rating,
            ratingsCount: Number(payload?.ratingsCount) || CAFE_INFO.ratingsCount,
            reviewsCount: Number(payload?.reviewsCount) || CAFE_INFO.reviewsCount,
            widgetUrl: CAFE_INFO.yandexReviewsWidgetUrl,
          };
        }
      }
    } catch {
      // Тихий переход на резервный срез отзывов Яндекс Карт
    }
  }

  return {
    reviews: YANDEX_SNAPSHOT_REVIEWS,
    source: 'yandex-snapshot',
    rating: CAFE_INFO.rating,
    ratingsCount: CAFE_INFO.ratingsCount,
    reviewsCount: CAFE_INFO.reviewsCount,
    widgetUrl: CAFE_INFO.yandexReviewsWidgetUrl,
  };
}
