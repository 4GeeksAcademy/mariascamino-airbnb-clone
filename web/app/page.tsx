"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { type HomeTab, MobileSearchTabs } from "@/components/mobile-search-tabs";

type Listing = {
  title: string;
  subtitle: string;
  price: string;
  image: string;
  roomId?: string;
};

const alojamientos: Listing[] = [
  {
    title: "Sachaca",
    subtitle: "7 camas · ★ 4.88",
    price: "$993 USD por 5 noches",
    roomId: "sachaca",
    image: "/properties/home-5.jpg",
  },
  {
    title: "Arequipa",
    subtitle: "6 camas · ★ 4.91",
    price: "$915 USD por 5 noches",
    roomId: "armas",
    image: "/properties/home-1.jpg",
  },
  {
    title: "Departamento en Cayma",
    subtitle: "4 camas · ★ 4.95",
    price: "$1,020 USD por 5 noches",
    roomId: "cayma",
    image: "/listings/departamento-cayma.jpg",
  },
];

const experiencias: Listing[] = [
  {
    title: "Deportes acuaticos",
    subtitle: "2h · desde $58 USD",
    price: "Experiencias en Grimaud",
    image: "/properties/home-2.jpg",
  },
  {
    title: "Catas",
    subtitle: "3h · desde $42 USD",
    price: "Experiencias culturales",
    image: "/properties/home-3.jpg",
  },
  {
    title: "Experiencias culturales",
    subtitle: "4h · desde $49 USD",
    price: "Descubre Niza",
    image: "/properties/home-4.jpg",
  },
];

const servicios: Listing[] = [
  {
    title: "Fotografia",
    subtitle: "Sesiones premium",
    price: "Servicios en Grimaud",
    image: "/properties/home-6.jpg",
  },
  {
    title: "Chefs",
    subtitle: "Menu a domicilio",
    price: "Cocina personalizada",
    image: "/properties/home-2.jpg",
  },
  {
    title: "Masaje",
    subtitle: "Relajacion en casa",
    price: "Bienestar",
    image: "/properties/home-3.jpg",
  },
];

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between px-6 pb-4 pt-8 md:px-10 md:pt-10">
      <h2 className="max-w-[620px] text-[28px] font-semibold leading-[1.1] tracking-[-0.01em] text-[#222325] md:text-[36px]">
        {title}
      </h2>
      <button className="grid h-11 w-11 place-items-center rounded-full bg-[#e7e7e7] text-[#202124]">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 11H18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M11 4L18 11L11 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

function ListingRail({ cards }: { cards: Listing[] }) {
  return (
    <div className="scrollbar-none flex gap-3 overflow-x-auto px-6 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-10">
      {cards.map((card) => (
        <article key={card.title} className="w-[74vw] max-w-[230px] shrink-0 md:w-full md:max-w-none">
          {card.roomId ? (
            <Link href={`/rooms/${card.roomId}`} className="group block relative overflow-hidden rounded-[22px]">
              <Image
                src={card.image}
                alt={card.title}
                width={420}
                height={320}
                className="h-[170px] w-full object-cover transition group-hover:scale-[1.01] md:h-[230px]"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#202124] shadow-sm">
                Favorito entre huespedes
              </span>
              <span className="absolute right-3 top-3 text-white">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M12 20.8L10.55 19.48C5.4 14.8 2 11.72 2 7.95C2 4.88 4.42 2.5 7.5 2.5C9.25 2.5 10.93 3.31 12 4.61C13.07 3.31 14.75 2.5 16.5 2.5C19.58 2.5 22 4.88 22 7.95C22 11.72 18.6 14.8 13.45 19.48L12 20.8Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </Link>
          ) : (
            <div className="relative overflow-hidden rounded-[22px]">
              <Image
                src={card.image}
                alt={card.title}
                width={420}
                height={320}
                className="h-[170px] w-full object-cover md:h-[230px]"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#202124] shadow-sm">
                Favorito entre huespedes
              </span>
              <span className="absolute right-3 top-3 text-white">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M12 20.8L10.55 19.48C5.4 14.8 2 11.72 2 7.95C2 4.88 4.42 2.5 7.5 2.5C9.25 2.5 10.93 3.31 12 4.61C13.07 3.31 14.75 2.5 16.5 2.5C19.58 2.5 22 4.88 22 7.95C22 11.72 18.6 14.8 13.45 19.48L12 20.8Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </div>
          )}
          <div className="pt-3 text-[#242628]">
            <h3 className="text-[22px] font-semibold leading-[1.12] md:text-[28px]">{card.title}</h3>
            <p className="mt-1 text-[18px] leading-[1.2] text-[#626469] md:text-[20px]">{card.subtitle}</p>
            <p className="mt-1 text-[19px] font-medium md:text-[22px]">{card.price}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function PromoCard() {
  return (
    <section className="px-6 pb-2 pt-7 md:px-10">
      <div className="relative overflow-hidden rounded-[26px] bg-[#f8f8f8] p-5 shadow-[0_2px_0_rgba(0,0,0,0.04),inset_0_0_0_1px_rgba(0,0,0,0.06)] md:p-7">
        <h3 className="max-w-[260px] text-[28px] font-semibold leading-[1.08] tracking-[-0.01em] text-[#222325] md:max-w-[760px] md:text-[34px]">
          Obten un 20% de descuento en traslados desde y hacia el aeropuerto
        </h3>
        <p className="mt-2.5 max-w-[255px] text-[16px] leading-[1.28] text-[#5d6065] md:max-w-[700px] md:text-[21px]">
          Obten un 20% de descuento en un traslado desde el aeropuerto hasta tu alojamiento en Grimaud.
        </p>
        <button className="mt-4 rounded-full bg-[#ececec] px-5 py-2 text-[16px] font-semibold text-[#26282b] md:text-[18px]">
          Reserva un traslado
        </button>
        <div className="absolute bottom-4 right-4 text-[54px] md:text-[70px]">🚐</div>
      </div>
    </section>
  );
}

function DesktopTopBar() {
  return (
    <header className="hidden border-b border-[#dedede] bg-[#f6f6f6] px-10 py-5 md:block">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between">
        <div className="text-[34px] font-semibold text-[#ff385c]">airbnb</div>
        <Link
          href="/catalog"
          className="flex items-center gap-4 rounded-full border border-[#d1d1d1] bg-white px-5 py-3 text-[20px] text-[#242628] shadow-sm"
        >
          <span>Anywhere</span>
          <span className="text-[#b4b4b4]">|</span>
          <span>Anytime</span>
          <span className="text-[#b4b4b4]">|</span>
          <span>Add guests</span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e31c5f] text-white">⌕</span>
        </Link>
        <div className="text-[20px] font-medium text-[#222325]">Become a host</div>
      </div>
    </header>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<HomeTab>("alojamientos");

  const currentCards = useMemo(() => {
    if (activeTab === "experiencias") return experiencias;
    if (activeTab === "servicios") return servicios;
    return alojamientos;
  }, [activeTab]);

  const titleByTab: Record<HomeTab, string> = {
    alojamientos: "Vistos recientemente",
    experiencias: "Descubre Experiencias en Grimaud",
    servicios: "Servicios en Grimaud",
  };

  return (
    <>
      <DesktopTopBar />
      <main className="mx-auto min-h-screen w-full max-w-[430px] bg-[#ececec] pb-36 md:max-w-[1320px] md:pb-16">
        <MobileSearchTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <PromoCard />
        <SectionTitle title={titleByTab[activeTab]} />
        <ListingRail cards={currentCards} />

        {activeTab === "alojamientos" ? (
          <>
            <SectionTitle title="Descubre Niza despues de tu viaje" />
            <ListingRail cards={alojamientos} />
          </>
        ) : null}

        <div className="md:hidden">
          <MobileBottomNav />
        </div>
      </main>
    </>
  );
}
