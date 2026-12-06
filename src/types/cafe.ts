export type MenuCategoryId = 'classic' | 'cold' | 'tea' | 'desserts' | 'addons';

export interface VolumePrice {
  volume: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  prices: VolumePrice[];
  badge?: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export type GalleryCategoryId = 'all' | 'interior' | 'exterior' | 'drinks';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategoryId, 'all'>;
}

export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  text: string;
  source: 'yandex-api' | 'yandex-snapshot';
}

export interface CafeFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface CafeInfo {
  name: string;
  city: string;
  address: string;
  fullAddress: string;
  workingHours: string;
  phoneDisplay: string;
  phoneHref: string;
  rating: number;
  ratingsCount: number;
  reviewsCount: number;
  yandexOrgId: string;
  coordinates: {
    lat: number;
    lon: number;
  };
  yandexMapsUrl: string;
  yandexReviewsUrl: string;
  yandexRouteUrl: string;
  yandexMapWidgetUrl: string;
  yandexReviewsWidgetUrl: string;
}
