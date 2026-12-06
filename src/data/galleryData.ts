import type { GalleryPhoto } from '../types/cafe';

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'interior-counter',
    src: './images/interior-counter.jpg',
    alt: 'Барная стойка и логотип Coffee Wake внутри кофейни',
    caption: 'Уютная барная стойка с фирменной подсветкой Coffee Wake и комфортной посадкой',
    category: 'interior',
  },
  {
    id: 'veranda-window',
    src: './images/veranda-window.jpg',
    alt: 'Панорамные окна и летняя деревянная веранда Coffee Wake',
    caption: 'Вид из зала на летнюю деревянную веранду с плетёными креслами',
    category: 'exterior',
  },
  {
    id: 'interior-latte',
    src: './images/interior-latte.jpg',
    alt: 'Латте-арт и мягкий диван в интерьере Coffee Wake',
    caption: 'Спокойный уголок за столиком с ароматным кофе и мягким диваном',
    category: 'interior',
  },
  {
    id: 'barista-station',
    src: './images/barista-station.jpg',
    alt: 'Рабочая зона бариста, кофемашина и сиропы в Coffee Wake',
    caption: 'Станция бариста: профессиональная кофемашина и коллекция сиропов',
    category: 'interior',
  },
  {
    id: 'iced-coffee',
    src: './images/iced-coffee.jpg',
    alt: 'Холодный кофе в брендированных стаканчиках Coffee Wake на веранде',
    caption: 'Холодные напитки с собой в фирменных стаканчиках на летней веранде',
    category: 'exterior',
  },
  {
    id: 'dessert-plate',
    src: './images/dessert-plate.jpg',
    alt: 'Свежий десерт с шоколадным соусом и прохладным напитком',
    caption: 'Десерты и сладкие завтраки к вашему любимому кофе',
    category: 'drinks',
  },
];
