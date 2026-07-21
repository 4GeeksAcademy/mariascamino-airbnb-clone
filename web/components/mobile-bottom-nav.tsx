const navItems = [
  { id: "explora", label: "Explora", active: true },
  { id: "favoritos", label: "Favoritos" },
  { id: "viajes", label: "Viajes" },
  { id: "mensajes", label: "Mensajes", hasDot: true },
  { id: "perfil", label: "Perfil", avatar: true },
];

function Icon({ id, active }: { id: string; active?: boolean }) {
  const color = active ? "#e31c5f" : "#6f7074";

  if (id === "explora") {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="10" r="6.8" stroke={color} strokeWidth="2.2" />
        <path d="M15.5 15.5L21 21" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "favoritos") {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 20.8L10.55 19.48C5.4 14.8 2 11.72 2 7.95C2 4.88 4.42 2.5 7.5 2.5C9.25 2.5 10.93 3.31 12 4.61C13.07 3.31 14.75 2.5 16.5 2.5C19.58 2.5 22 4.88 22 7.95C22 11.72 18.6 14.8 13.45 19.48L12 20.8Z"
          stroke={color}
          strokeWidth="1.9"
        />
      </svg>
    );
  }

  if (id === "viajes") {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 9.5L12 3L21 9.5V20.5H3V9.5Z" stroke={color} strokeWidth="1.9" />
        <path d="M9 20.5V14H15V20.5" stroke={color} strokeWidth="1.9" />
      </svg>
    );
  }

  if (id === "mensajes") {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4.7H20V16.3H8L4 20V4.7Z" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    );
  }

  return <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#f4b7c5] to-[#8b5cf6] text-[12px] font-bold text-white">JP</div>;
}

export function MobileBottomNav() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d9d9d9] bg-[#f4f4f4] px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-2.5">
      <nav className="mx-auto grid max-w-[520px] grid-cols-5 gap-1">
        {navItems.map((item) => (
          <button key={item.id} className="relative flex flex-col items-center gap-1">
            <Icon id={item.id} active={item.active} />
            {item.hasDot ? <span className="absolute right-5 top-0 h-2.5 w-2.5 rounded-full bg-[#e31c5f]" /> : null}
            <span className={`text-[12px] ${item.active ? "font-semibold text-[#e31c5f]" : "text-[#66686d]"}`}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
