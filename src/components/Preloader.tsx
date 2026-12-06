import { useEffect, useState } from 'react';
import { BrandMarkIcon } from './icons/BrandIcons';

export function Preloader() {
  const [isFading, setIsFading] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setIsFading(true), 520);
    const hideTimer = window.setTimeout(() => setIsVisible(false), 900);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`preloader ${isFading ? 'preloader--hidden' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader-inner">
        <div className="preloader-emblem">
          <BrandMarkIcon size={64} />
        </div>
        <div className="preloader-title">Coffee Wake</div>
        <div className="preloader-sub">Талдом · мкр. Юбилейный, 19</div>
        <div className="preloader-bar">
          <span className="preloader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
