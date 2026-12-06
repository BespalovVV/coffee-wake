import type { ReactNode } from 'react';
import { CAFE_FEATURES } from '../data/cafeInfo';
import {
  CoffeeCupIcon,
  DessertIcon,
  GiftCardIcon,
  TakeawayCupIcon,
  VerandaSunIcon,
  WifiWorkspaceIcon,
} from './icons/BrandIcons';

const ICON_MAP: Record<string, ReactNode> = {
  coffee: <CoffeeCupIcon size={26} />,
  sun: <VerandaSunIcon size={26} />,
  wifi: <WifiWorkspaceIcon size={26} />,
  cake: <DessertIcon size={26} />,
  cup: <TakeawayCupIcon size={26} />,
  gift: <GiftCardIcon size={26} />,
};

export function FeaturesSection() {
  return (
    <section className="section section--alt" aria-label="Особенности кофейни">
      <div className="container">
        <div className="features-grid">
          {CAFE_FEATURES.map((feature) => (
            <article key={feature.id} className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                {ICON_MAP[feature.iconName] ?? <CoffeeCupIcon size={26} />}
              </div>
              <h2 className="feature-title">{feature.title}</h2>
              <p className="feature-desc">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
