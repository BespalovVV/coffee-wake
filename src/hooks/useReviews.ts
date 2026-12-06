import { useEffect, useState } from 'react';
import { CAFE_INFO } from '../data/cafeInfo';
import { YANDEX_SNAPSHOT_REVIEWS } from '../data/reviewsData';
import { fetchYandexReviews } from '../services/reviewsService';
import type { Review } from '../types/cafe';

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>(YANDEX_SNAPSHOT_REVIEWS);
  const [source, setSource] = useState<'yandex-api' | 'yandex-snapshot'>('yandex-snapshot');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [rating, setRating] = useState<number>(CAFE_INFO.rating);
  const [ratingsCount, setRatingsCount] = useState<number>(CAFE_INFO.ratingsCount);
  const [reviewsCount, setReviewsCount] = useState<number>(CAFE_INFO.reviewsCount);

  useEffect(() => {
    const controller = new AbortController();

    fetchYandexReviews(controller.signal)
      .then((result) => {
        setReviews(result.reviews);
        setSource(result.source);
        setRating(result.rating);
        setRatingsCount(result.ratingsCount);
        setReviewsCount(result.reviewsCount);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return {
    reviews,
    source,
    isLoading,
    rating,
    ratingsCount,
    reviewsCount,
    widgetUrl: CAFE_INFO.yandexReviewsWidgetUrl,
  };
}
