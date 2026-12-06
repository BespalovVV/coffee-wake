import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/**
 * Фирменная круглая эмблема Coffee Wake:
 * восходящее утреннее солнце и кофейное зерно в пастельной палитре.
 */
export function BrandMarkIcon({ size = 38, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <circle cx="24" cy="24" r="22.5" fill="#FAF6F1" stroke="#587264" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="18.5" fill="#E6EDE8" stroke="#7A9687" strokeWidth="1" strokeDasharray="2 2.5" />

      {/* Утренние лучи (Wake) */}
      <path
        d="M24 9v3.2M15.2 12.6l2.1 2.2M32.8 12.6l-2.1 2.2M11.5 20.5h3M33.5 20.5h3"
        stroke="#C29173"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Тёплое солнце за зерном */}
      <path
        d="M15.5 23a8.5 8.5 0 0 1 17 0"
        fill="#C29173"
        fillOpacity="0.28"
        stroke="#C29173"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Кофейное зерно (Coffee) */}
      <ellipse
        cx="24"
        cy="28.5"
        rx="8.5"
        ry="10.5"
        transform="rotate(-18 24 28.5)"
        fill="#587264"
      />
      <path
        d="M20.6 19.6c3.2 3.2.8 6.4 3.4 9.2 2.4 2.6.8 5.6 2.8 8.1"
        stroke="#FAF6F1"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoffeeCupIcon({ size = 26, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <path d="M5 12h14v7a7 7 0 0 1-14 0v-7Z" fill="#7A9687" fillOpacity="0.22" stroke="#587264" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M19 13.5h2.5a2.5 2.5 0 0 1 0 5H19" stroke="#587264" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 23h16" stroke="#C29173" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9.5 6.5c0 1.5-1.2 2-1.2 3.3M13.5 5.5c0 1.5-1.2 2-1.2 3.3" stroke="#C29173" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function VerandaSunIcon({ size = 26, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <circle cx="14" cy="14" r="5" fill="#C29173" fillOpacity="0.28" stroke="#C29173" strokeWidth="1.8" />
      <path
        d="M14 4v2.5M14 21.5V24M4 14h2.5M21.5 14H24M6.9 6.9l1.8 1.8M19.3 19.3l1.8 1.8M21.1 6.9l-1.8 1.8M8.7 19.3l-1.8 1.8"
        stroke="#587264"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WifiWorkspaceIcon({ size = 26, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <path d="M4.5 11.5a13.5 13.5 0 0 1 19 0" stroke="#587264" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 15a8.5 8.5 0 0 1 12 0" stroke="#7A9687" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M11.3 18.5a4 4 0 0 1 5.4 0" stroke="#C29173" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="14" cy="22" r="1.6" fill="#C29173" />
    </svg>
  );
}

export function DessertIcon({ size = 26, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 15.5 19.5 8c2 1.4 3.5 4.2 3.5 7.5H5Z"
        fill="#C29173"
        fillOpacity="0.24"
        stroke="#587264"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M5 15.5h18v5.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 5 21v-5.5Z" stroke="#587264" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="17.5" cy="7.5" r="2" fill="#C29173" />
    </svg>
  );
}

export function TakeawayCupIcon({ size = 26, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <path d="M7.5 10h13l-1.6 13.5H9.1L7.5 10Z" fill="#7A9687" fillOpacity="0.2" stroke="#587264" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6.5 10h15l-1.2-3.5H7.7L6.5 10Z" stroke="#587264" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M10.5 4.5h7" stroke="#C29173" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="14" cy="16.5" r="2.2" fill="#C29173" fillOpacity="0.7" />
    </svg>
  );
}

export function GiftCardIcon({ size = 26, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <rect x="4.5" y="10.5" width="19" height="12.5" rx="2.5" fill="#C29173" fillOpacity="0.2" stroke="#587264" strokeWidth="1.8" />
      <path d="M4.5 14.5h19M14 10.5V23" stroke="#587264" strokeWidth="1.8" />
      <path d="M14 10.5c-1.8 0-3.8-1-3.8-2.8a2 2 0 0 1 3.8-.5 2 2 0 0 1 3.8.5c0 1.8-2 2.8-3.8 2.8Z" stroke="#C29173" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
