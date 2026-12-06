export function PaymentIcon({ id }: { id: string }) {
  switch (id) {
    case 'shopeepay':
      return (
        <div className="w-8 h-8 rounded-md bg-[#EE4D2D] flex items-center justify-center shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 8.5H18L17 20H7L6 8.5Z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M9 8.5V7C9 5.34 10.34 4 12 4C13.66 4 15 5.34 15 7V8.5"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <text
              x="12"
              y="16.5"
              textAnchor="middle"
              fill="white"
              fontSize="7"
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              S
            </text>
          </svg>
        </div>
      );
    case 'garena_shells':
      return (
        <div className="w-8 h-8 rounded-md bg-amber-50 border border-amber-200/70 flex items-center justify-center shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 4C7.2 4 3.5 7.5 3.5 12C3.5 15.2 5.4 17.6 7.5 19H16.5C18.6 17.6 20.5 15.2 20.5 12C20.5 7.5 16.8 4 12 4Z"
              fill="#FACC15"
              stroke="#CA8A04"
              strokeWidth="1.4"
            />
            <path d="M12 4V19M8 6L9.5 19M16 6L14.5 19" stroke="#CA8A04" strokeWidth="1.2" />
          </svg>
        </div>
      );
    case 'paypal':
      return (
        <div className="w-8 h-8 rounded-md bg-sky-50 border border-sky-200/70 flex items-center justify-center shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M7.5 19L9.4 6H14.8C17.2 6 18.6 7.4 18.2 9.7C17.8 12.2 15.8 13.5 13.4 13.5H10.8L10 19H7.5Z"
              fill="#003087"
            />
            <path
              d="M10.4 19L11.8 9.8H16C18 9.8 19.2 11 18.8 13C18.4 15.1 16.8 16.2 14.7 16.2H12.7L12.1 19H10.4Z"
              fill="#0079C1"
              fillOpacity="0.88"
            />
          </svg>
        </div>
      );
    case 'visa_mc':
      return (
        <div className="w-9 h-8 rounded-md bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0 px-1">
          <div className="flex items-center">
            <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1.5 inline-block opacity-90" />
          </div>
        </div>
      );
    case 'razer_gold':
      return (
        <div className="w-8 h-8 rounded-md bg-amber-50 border border-amber-300/70 flex items-center justify-center shrink-0">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600 border border-amber-700/40 flex items-center justify-center text-[7px] font-extrabold text-amber-950">
            GOLD
          </div>
        </div>
      );
    default:
      return null;
  }
}
