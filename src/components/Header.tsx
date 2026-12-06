import { Plus, User } from 'lucide-react';
import { FreeFireDiamondIcon } from './FreeFireDiamond';

interface HeaderProps {
  diamondBalance: number;
  isLoggedIn: boolean;
  playerName?: string;
  onOpenAddDiamond: () => void;
  onProfileClick: () => void;
}

export function Header({
  diamondBalance,
  isLoggedIn,
  playerName,
  onOpenAddDiamond,
  onProfileClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200/80">
      <div className="max-w-5xl mx-auto px-4 h-13 flex items-center justify-between gap-3">
        {/* Left Brand Lockup matching Garena Official Top Up Center */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Garena stylized red crest */}
            <svg
              width="26"
              height="26"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M18 4C11.2 4 6 9.1 6 15.8C6 21.8 10.3 26.8 16.2 27.6C12.7 25.9 10.7 22.8 10.7 19C10.7 14 14.3 10.2 19.2 10.2C23.5 10.2 26.8 13.1 27.4 17.1H19.8V21.1H30.8C31.3 19.6 31.6 17.8 31.6 15.9C31.6 9.1 25.8 4 18 4Z"
                fill="#D81B24"
              />
              <path
                d="M18 29.8C13.9 29.8 10.2 28.1 7.6 25.3C10.2 29.6 14.8 32.2 20.1 32.2C26.4 32.2 31.4 28.1 32.6 22.4H27.7C26.3 26.8 22.5 29.8 18 29.8Z"
                fill="#D81B24"
              />
            </svg>
            <span className="font-display font-bold text-[15px] tracking-tight text-[#1E2430] whitespace-nowrap">
              Garena
            </span>
          </div>

          <span className="h-4 w-px bg-gray-300 shrink-0" aria-hidden="true" />

          <span className="text-[12px] sm:text-[13px] font-medium text-gray-500 truncate leading-tight">
            Official Top Up Center
          </span>
        </div>

        {/* Right Controls: Live Diamond Balance + Add Diamond + Profile */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAddDiamond}
            title="Add Diamond"
            className="flex items-center gap-1.5 h-9 px-2.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200/80 transition-colors cursor-pointer"
          >
            <FreeFireDiamondIcon size={18} />
            <span className="text-xs font-bold text-slate-800 tabular-nums">
              {diamondBalance.toLocaleString()}
            </span>
            <span className="w-4 h-4 rounded-full bg-[#D81B24] text-white flex items-center justify-center ml-0.5">
              <Plus className="w-3 h-3" strokeWidth={2.75} />
            </span>
          </button>

          <button
            type="button"
            onClick={onProfileClick}
            aria-label={isLoggedIn ? `Logged in as ${playerName}` : 'Player profile'}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isLoggedIn
                ? 'bg-red-50 border-red-200 text-[#D81B24]'
                : 'bg-gray-100 border-gray-200 text-gray-500 hover:bg-gray-200'
            }`}
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
