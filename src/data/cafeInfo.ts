import type { CafeFeature, CafeInfo } from '../types/cafe';

export const CAFE_INFO: CafeInfo = {
  name: 'Coffee Wake',
  city: 'Талдом',
  address: 'микрорайон Юбилейный, 19',
  fullAddress: 'Московская область, г. Талдом, мкр. Юбилейный, 19',
  workingHours: 'Ежедневно, 08:00 – 22:00',
  phoneDisplay: '+7 (985) 891-48-85',
  phoneHref: 'tel:+79858914885',
  rating: 5.0,
  ratingsCount: 70,
  reviewsCount: 58,
  yandexOrgId: '109193665597',
  coordinates: {
    lat: 56.738759,
    lon: 37.529924,
  },
  yandexMapsUrl: 'https://yandex.ru/maps/org/coffee_wake/109193665597/',
  yandexReviewsUrl: 'https://yandex.ru/maps/org/coffee_wake/109193665597/reviews/',
  yandexRouteUrl: 'https://yandex.ru/maps/?rtext=~56.738759,37.529924&rtt=auto',
  yandexMapWidgetUrl:
    'https://yandex.ru/map-widget/v1/org/coffee_wake/109193665597/?ll=37.529923%2C56.739169&z=17',
  yandexReviewsWidgetUrl:
    'https://yandex.ru/maps-reviews-widget/109193665597?comments',
};

export const CAFE_FEATURES: CafeFeature[] = [
  {
    id: 'coffee',
    title: 'Насыщенный кофе',
    description: 'Классика, авторский раф, матча и альтернативное молоко.',
    iconName: 'coffee',
  },
  {
    id: 'veranda',
    title: 'Летняя веранда',
    description: 'Уютная деревянная веранда и панорамные окна с видом на район.',
    iconName: 'sun',
  },
  {
    id: 'wifi',
    title: 'Wi-Fi и розетки',
    description: 'Удобно поработать с ноутбуком или спокойно отдохнуть за столиком.',
    iconName: 'wifi',
  },
  {
    id: 'desserts',
    title: 'Свежие десерты',
    description: 'Чизкейки, тарталетки, торты и фирменные орешки со сгущёнкой.',
    iconName: 'cake',
  },
  {
    id: 'takeaway',
    title: 'Кофе с собой',
    description: 'Быстрое приготовление в стильных брендированных стаканчиках.',
    iconName: 'cup',
  },
  {
    id: 'gift',
    title: 'Подарочные сертификаты',
    description: 'Приятный повод порадовать близких любимыми напитками.',
    iconName: 'gift',
  },
];
