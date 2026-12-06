import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import { GALLERY_PHOTOS } from '../data/galleryData';
import { useLightbox } from '../hooks/useLightbox';
import type { GalleryCategoryId } from '../types/cafe';

const GALLERY_FILTERS: { id: GalleryCategoryId; label: string }[] = [
  { id: 'all', label: 'Все фото' },
  { id: 'interior', label: 'Интерьер зала' },
  { id: 'exterior', label: 'Веранда и вид' },
  { id: 'drinks', label: 'Напитки и десерты' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategoryId>('all');

  const photos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const lightbox = useLightbox(photos.length);
  const activePhoto =
    lightbox.activeIndex !== null ? photos[lightbox.activeIndex] : null;

  return (
    <section id="gallery" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Camera size={15} />
            <span>Внешний и внутренний вид</span>
          </span>
          <h2 className="section-title">Атмосфера внутри и на веранде</h2>
          <p className="section-subtitle">
            Камерный уютный зал на 4 столика с панорамными окнами, стильной стойкой
            бариста и деревянной летней верандой. Нажмите на фото, чтобы открыть крупнее.
          </p>
        </div>

        <div className="tabs-scroll" role="tablist" aria-label="Фильтр фотографий">
          {GALLERY_FILTERS.map((item) => {
            const isActive = item.id === filter;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tab-pill ${isActive ? 'tab-pill--active' : ''}`}
                onClick={() => {
                  setFilter(item.id);
                  lightbox.close();
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className="gallery-card"
              onClick={() => lightbox.open(index)}
            >
              <div className="gallery-img-wrap">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </div>
              <div className="gallery-caption">{photo.caption}</div>
            </button>
          ))}
        </div>
      </div>

      {lightbox.isOpen && activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={lightbox.close}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="lightbox-img"
            />
            <div className="lightbox-bar">
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                {activePhoto.caption}
              </span>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Предыдущее фото"
                  onClick={lightbox.prev}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Следующее фото"
                  onClick={lightbox.next}
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Закрыть просмотр"
                  onClick={lightbox.close}
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
