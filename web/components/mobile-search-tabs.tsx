import Link from "next/link";

export type HomeTab = "alojamientos" | "experiencias" | "servicios";

type MobileSearchTabsProps = {
  activeTab: HomeTab;
  onTabChange: (tab: HomeTab) => void;
  searchHref?: string;
};

const tabs: Array<{ id: HomeTab; label: string; emoji?: string; badge?: string }> = [
  { id: "alojamientos", label: "Alojamientos", emoji: "🏠" },
  { id: "experiencias", label: "Experiencias", emoji: "🎈", badge: "NOVEDAD" },
  { id: "servicios", label: "Servicios", emoji: "🛎️", badge: "NOVEDAD" },
];

export function MobileSearchTabs({ activeTab, onTabChange, searchHref = "/catalog" }: MobileSearchTabsProps) {
  return (
    <div className="border-b border-[#e1e1e1] bg-[#f2f2f2] px-5 pb-0 pt-3 md:px-10 md:pt-6">
      <Link
        href={searchHref}
        className="mb-3 flex w-full items-center justify-center gap-2.5 rounded-[999px] border border-[#d0d0d0] bg-[#f6f6f6] py-4 text-base font-semibold text-[#2f3133] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.02)] md:mx-auto md:max-w-[760px] md:py-5 md:text-[22px]"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.8" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
        Empieza la busqueda
      </Link>

      <div className="grid grid-cols-3 gap-2 md:mx-auto md:max-w-[760px] md:gap-10">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative pb-3 text-center"
              aria-current={isActive ? "page" : undefined}
            >
              <div className="mb-1 flex min-h-[32px] items-center justify-center gap-1.5 text-[12px] font-bold text-[#34415d] md:mb-2 md:min-h-[38px]">
                <span className="text-[26px] leading-none md:text-[30px]">{tab.emoji}</span>
                {tab.badge ? (
                  <span className="rounded-full bg-[#4a5f87] px-2 py-0.5 text-[8px] tracking-[0.08em] text-white md:text-[9px]">
                    {tab.badge}
                  </span>
                ) : null}
              </div>
              <span className="block text-[15px] font-semibold text-[#5e6064] md:text-[22px]">{tab.label}</span>
              <span
                className={`absolute bottom-0 left-1/2 h-[4px] w-[64%] -translate-x-1/2 rounded-t-full transition ${
                  isActive ? "bg-[#202124]" : "bg-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
