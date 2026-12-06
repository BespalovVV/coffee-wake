import { Coffee } from 'lucide-react';
import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import type { MenuCategoryId } from '../types/cafe';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('classic');

  const currentCategory = MENU_CATEGORIES.find((cat) => cat.id === activeCategory);
  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Coffee size={15} />
            <span>Меню кофейни</span>
          </span>
          <h2 className="section-title">Напитки и десерты на каждый день</h2>
          <p className="section-subtitle">
            Актуальные позиции по меню кофейни Coffee Wake. Можно выбрать удобный объём
            и добавить сироп или альтернативное молоко.
          </p>
        </div>

        <div className="tabs-scroll" role="tablist" aria-label="Категории меню">
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tab-pill ${isActive ? 'tab-pill--active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {currentCategory && (
          <p className="menu-category-note">{currentCategory.subtitle}</p>
        )}

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="menu-card">
              <div>
                <div className="menu-card-top">
                  <h3 className="menu-card-title">{item.name}</h3>
                  {item.badge && <span className="menu-badge">{item.badge}</span>}
                </div>
                <p className="menu-card-desc">{item.description}</p>
              </div>

              <div className="menu-prices">
                {item.prices.map((entry) => (
                  <div key={`${item.id}-${entry.volume}`} className="price-chip">
                    <span className="price-chip-vol">{entry.volume}</span>
                    <span className="price-chip-val">{entry.price} ₽</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="menu-legal-note">
          * Цены, объёмы и наличие позиций могут отличаться в зависимости от сезона и поставок.
          Внешний вид напитков и десертов может отличаться от изображений на сайте. Актуальную
          стоимость и состав уточняйте у бариста.
        </p>
      </div>
    </section>
  );
}
