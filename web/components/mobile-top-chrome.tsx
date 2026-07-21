type MobileTopChromeProps = {
  showCompactDomain?: boolean;
};

export function MobileTopChrome({ showCompactDomain = false }: MobileTopChromeProps) {
  if (showCompactDomain) {
    return (
      <header className="px-6 pt-7 pb-3">
        <div className="mx-auto w-fit rounded-full bg-[#f0f0f0] px-8 py-2 text-[16px] font-semibold text-[#202124]">
          airbnb.com.pe
        </div>
      </header>
    );
  }

  return (
    <header className="px-4 pt-7 pb-3">
      <div className="flex items-center justify-between rounded-full bg-[#f0f0f0] px-3.5 py-2.5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]">
        <button aria-label="Abrir menu" className="text-[#1c1c1e]">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3.5" y="4.5" width="21" height="11" rx="3" stroke="currentColor" strokeWidth="2.5" />
            <path d="M3.5 20H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M3.5 24H11.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>

        <div className="text-[17px] font-semibold tracking-[-0.01em] text-[#202124]">airbnb.com.pe</div>

        <button aria-label="Recargar" className="text-[#1c1c1e]">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M23 8.5V3.75M23 3.75H18.25M23 3.75L18.5 8.25"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M23 14C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14C5 9.02944 9.02944 5 14 5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
