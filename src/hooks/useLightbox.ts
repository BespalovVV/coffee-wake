import { useCallback, useEffect, useState } from 'react';

export function useLightbox(totalItems: number) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const open = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % totalItems));
  }, [totalItems]);

  const prev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + totalItems) % totalItems
    );
  }, [totalItems]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') next();
      if (event.key === 'ArrowLeft') prev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, close, next, prev]);

  return {
    activeIndex,
    isOpen: activeIndex !== null,
    open,
    close,
    next,
    prev,
  };
}
