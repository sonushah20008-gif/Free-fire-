import { useId } from 'react';

interface FreeFireDiamondIconProps {
  className?: string;
  size?: number;
}

/**
 * Authentic multi-faceted Free Fire Diamond icon.
 * Features the signature brilliant ice-cyan crown, deep cobalt pavilion facets,
 * crisp white specular highlights, and luminous outer bevel.
 */
export function FreeFireDiamondIcon({ className = '', size = 24 }: FreeFireDiamondIconProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`ff-rim-${uid}`} x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F9FF" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`ff-crown-${uid}`} x1="16" y1="10" x2="48" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0FDFF" />
          <stop offset="55%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id={`ff-table-${uid}`} x1="20" y1="12" x2="44" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id={`ff-pavilion-l-${uid}`} x1="6" y1="24" x2="32" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id={`ff-pavilion-c-${uid}`} x1="22" y1="25" x2="42" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`ff-pavilion-r-${uid}`} x1="32" y1="25" x2="58" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#075985" />
        </linearGradient>
      </defs>

      {/* Outer subtle drop shadow / glow */}
      <path
        d="M17.5 11H46.5L59 25.5L32 56.5L5 25.5L17.5 11Z"
        fill="#0284C7"
        fillOpacity="0.16"
        transform="translate(0, 1.5)"
      />

      {/* Base diamond silhouette */}
      <path
        d="M17.5 10.5H46.5L58.5 24.8L32 55.5L5.5 24.8L17.5 10.5Z"
        fill={`url(#ff-rim-${uid})`}
        stroke="#0284C7"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Top left crown facet */}
      <path d="M17.5 10.5L23.2 24.8H5.5L17.5 10.5Z" fill="#BAE6FD" />

      {/* Top right crown facet */}
      <path d="M46.5 10.5L40.8 24.8H58.5L46.5 10.5Z" fill="#38BDF8" />

      {/* Center crown trapezoids */}
      <path d="M17.5 10.5H46.5L40.8 24.8H23.2L17.5 10.5Z" fill={`url(#ff-crown-${uid})`} />

      {/* Crisp inner table octagon/polygon */}
      <path
        d="M21.5 13.8H42.5L45.2 19.8L38.8 23.2H25.2L18.8 19.8L21.5 13.8Z"
        fill={`url(#ff-table-${uid})`}
        fillOpacity="0.92"
      />

      {/* Left lower pavilion facet */}
      <path d="M5.5 24.8H23.2L32 55.5L5.5 24.8Z" fill={`url(#ff-pavilion-l-${uid})`} />

      {/* Center lower pavilion facet */}
      <path d="M23.2 24.8H40.8L32 55.5L23.2 24.8Z" fill={`url(#ff-pavilion-c-${uid})`} />

      {/* Right lower pavilion facet */}
      <path d="M40.8 24.8H58.5L32 55.5L40.8 24.8Z" fill={`url(#ff-pavilion-r-${uid})`} />

      {/* Mid-girdle specular facet highlight */}
      <path
        d="M23.2 24.8H40.8L32 42L23.2 24.8Z"
        fill="#E0F7FF"
        fillOpacity="0.35"
      />

      {/* Crisp internal facet lines */}
      <path
        d="M5.5 24.8H58.5M17.5 10.5L23.2 24.8L32 55.5M46.5 10.5L40.8 24.8L32 55.5"
        stroke="#E0F7FF"
        strokeOpacity="0.72"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />

      {/* Sharp bright gleam on top-left edge */}
      <path
        d="M19.5 13L25.5 13L22.5 18.5L17 18.5L19.5 13Z"
        fill="#FFFFFF"
        fillOpacity="0.85"
      />
      <circle cx="43.5" cy="16" r="1.4" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
}

interface SpecialDealArtworkProps {
  variant: 'weekly' | 'monthly' | 'weekly_lite';
}

export function SpecialDealArtwork({ variant }: SpecialDealArtworkProps) {
  const palette = {
    weekly: {
      bgFrom: '#4C1D95',
      bgVia: '#9333EA',
      bgTo: '#C026D3',
      cardRim: '#FDE047',
      badgeText: 'W',
      accent: '#E879F9',
    },
    monthly: {
      bgFrom: '#92400E',
      bgVia: '#D97706',
      bgTo: '#FACC15',
      cardRim: '#FEF08A',
      badgeText: 'M',
      accent: '#FDE047',
    },
    weekly_lite: {
      bgFrom: '#1E3A8A',
      bgVia: '#2563EB',
      bgTo: '#06B6D4',
      cardRim: '#7DD3FC',
      badgeText: 'W',
      accent: '#38BDF8',
    },
  }[variant];

  return (
    <div
      className="relative w-full h-24 rounded-lg overflow-hidden flex items-center justify-between px-3 py-2"
      style={{
        background: `linear-gradient(135deg, ${palette.bgFrom} 0%, ${palette.bgVia} 55%, ${palette.bgTo} 100%)`,
      }}
    >
      {/* Subtle geometric diagonal sheen */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(255,255,255,0.6) 0%, transparent 45%)',
        }}
      />

      {/* Left Pass Badge */}
      <div className="relative z-10 flex flex-col justify-between h-full py-0.5">
        <span className="text-[9px] font-bold tracking-wider uppercase text-white/90 leading-none">
          FREE FIRE
        </span>
        <div className="flex items-baseline gap-1 my-auto">
          <div
            className="w-8 h-8 rounded-md flex items-center justify-center font-display font-extrabold text-lg text-white shadow-sm border"
            style={{
              borderColor: palette.cardRim,
              backgroundColor: 'rgba(0,0,0,0.28)',
            }}
          >
            {palette.badgeText}
          </div>
          {variant === 'weekly_lite' && (
            <span className="text-[10px] font-extrabold tracking-tight text-sky-100 uppercase">
              LITE
            </span>
          )}
        </div>
        <span className="text-[9px] font-medium text-white/80 leading-none">
          Membership
        </span>
      </div>

      {/* Right Diamond Treasure Cluster */}
      <div className="relative z-10 flex items-center justify-end w-20 h-full">
        <FreeFireDiamondIcon
          size={22}
          className="absolute -left-1 bottom-2 -rotate-12 opacity-90"
        />
        <FreeFireDiamondIcon
          size={26}
          className="absolute right-6 top-1 rotate-6 opacity-95"
        />
        <FreeFireDiamondIcon
          size={36}
          className="relative z-10 translate-y-1 drop-shadow-md"
        />
        <FreeFireDiamondIcon
          size={20}
          className="absolute right-0 bottom-1 rotate-12"
        />
      </div>
    </div>
  );
}
