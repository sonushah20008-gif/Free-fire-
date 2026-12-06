import { ShieldCheck } from 'lucide-react';
import { FreeFireDiamondIcon } from './FreeFireDiamond';

export function GameBanner() {
  return (
    <section
      aria-label="Free Fire Official Top Up"
      className="relative w-full rounded-xl overflow-hidden bg-gradient-to-r from-[#1A1A1D] via-[#2D221B] to-[#6B4A16] shadow-sm border border-black/10"
    >
      {/* Subtle diagonal tactical light accents */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(115deg, transparent 40%, rgba(251, 191, 36, 0.28) 65%, rgba(245, 158, 11, 0.14) 85%, transparent 100%)',
        }}
      />

      <div className="relative z-10 px-3.5 py-3 sm:px-5 sm:py-4 flex items-center justify-between gap-3">
        {/* Left Game Icon + Title + Secure Payment */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Free Fire Tile Icon */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-red-700 p-[2px] shrink-0 shadow-md">
            <div className="w-full h-full rounded-[10px] bg-gradient-to-b from-[#2A1B12] to-[#111113] flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-amber-300/15" />
              <span className="font-display font-extrabold text-[15px] sm:text-[17px] tracking-tighter text-white leading-none relative z-10">
                FF
              </span>
              <span className="text-[7px] font-bold tracking-widest text-amber-300 uppercase mt-0.5 relative z-10">
                MAX
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <h1 className="font-display font-bold text-white text-base sm:text-lg leading-tight truncate">
              Free Fire
            </h1>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] sm:text-xs font-medium text-amber-200/95">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">100% Secure Payment</span>
            </div>
          </div>
        </div>

        {/* Right Stylized Diamond & Tactical Crest */}
        <div className="flex items-center gap-2 shrink-0 pr-1">
          <div className="hidden xs:flex sm:flex items-center -space-x-2">
            <FreeFireDiamondIcon size={24} className="-rotate-12 opacity-80" />
            <FreeFireDiamondIcon size={34} className="drop-shadow-lg z-10" />
            <FreeFireDiamondIcon size={22} className="rotate-12 opacity-85" />
          </div>
        </div>
      </div>
    </section>
  );
}
