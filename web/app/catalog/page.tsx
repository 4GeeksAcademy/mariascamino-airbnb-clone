import Image from "next/image";
import Link from "next/link";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";

type ResultCard = {
  roomId: string;
  title: string;
  subtitle: string;
  details: string;
  date: string;
  price: string;
  oldPrice?: string;
  image: string;
};

const results: ResultCard[] = [
  {
    roomId: "armas",
    title: "Apartamento en Arequipa",
    subtitle: "Amplio y nuevo Dpto. 1 cuadra de la Plaza de...",
    details: "3 habitaciones · 5 camas · 2 banos",
    date: "5 - 10 de oct",
    price: "$915 USD por 5 noches",
    oldPrice: "$1,043 USD",
    image: "/listings/departamento-cayma.jpg",
  },
  {
    roomId: "cayma",
    title: "Apartamento en Cayma",
    subtitle: "Wabi Sabi · Departamento premium de 3...",
    details: "3 habitaciones · 4 camas · 2 banos",
    date: "4 - 9 de oct",
    price: "$494 USD por 5 noches",
    oldPrice: "$537 USD",
    image: "/properties/home-4.jpg",
  },
  {
    roomId: "sachaca",
    title: "Alojamiento en Sachaca",
    subtitle: "Descanso familiar con piscina, jacuzzi y...",
    details: "6 habitaciones · 7 camas · 5.5 banos",
    date: "5 - 10 de oct",
    price: "$993 USD por 5 noches",
    image: "/properties/home-5.jpg",
  },
];

function MobileCatalogTop() {
  return (
    <div className="border-b border-[#dfdfdf] bg-[#f3f3f3] px-4 pb-4 pt-6">
      <div className="flex items-center gap-3">
        <Link href="/" className="grid h-11 w-11 place-items-center text-[#222325]" aria-label="Volver">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 4L7 11L14 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <Link
          href="/catalog"
          className="flex-1 rounded-[999px] border border-[#d0d0d0] bg-[#f6f6f6] px-6 py-3 text-center"
        >
          <div className="text-[16px] font-semibold text-[#222325]">Alojamientos en Arequipa</div>
          <div className="text-[14px] font-semibold text-[#6f7277]">5 - 10 de oct (+2) · 5 huespedes</div>
        </Link>
        <button className="grid h-11 w-11 place-items-center text-[#222325]" aria-label="Filtros">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="9" cy="7" r="2" fill="#f3f3f3" stroke="currentColor" strokeWidth="2" />
            <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="15" cy="12" r="2" fill="#f3f3f3" stroke="currentColor" strokeWidth="2" />
            <path d="M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="11" cy="17" r="2" fill="#f3f3f3" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function ResultItem({ card }: { card: ResultCard }) {
  return (
    <article className="px-4 pb-7 pt-5">
      <Link href={`/rooms/${card.roomId}`} className="group relative block overflow-hidden rounded-[26px]">
        <Image
          src={card.image}
          alt={card.title}
          width={760}
          height={480}
          className="h-[235px] w-full object-cover transition group-hover:scale-[1.01]"
        />
        <span className="absolute left-5 top-4 rounded-full bg-white/90 px-5 py-2 text-[14px] font-semibold text-[#202124]">
          Favorito entre huespedes
        </span>
      </Link>
      <div className="pt-4">
        <div className="flex items-start justify-between gap-3 text-[#222325]">
          <h2 className="text-[30px] font-semibold leading-[1.12]">{card.title}</h2>
          <div className="pt-1 text-[16px] font-medium">★ 4.88 (34)</div>
        </div>
        <p className="mt-1 text-[16px] text-[#66696f]">{card.subtitle}</p>
        <p className="text-[16px] text-[#66696f]">{card.details}</p>
        <p className="text-[16px] text-[#66696f]">{card.date}</p>
        <div className="mt-2 text-[17px] text-[#3b3d40]">
          {card.oldPrice ? <span className="mr-2 line-through text-[#76787d]">{card.oldPrice}</span> : null}
          <span className="font-semibold underline">{card.price.split(" por ")[0]}</span>
          <span> por {card.price.split(" por ")[1]}</span>
        </div>
        <div className="mt-1 inline-block rounded-full bg-[#e7e7e7] px-3 py-1 text-[14px] font-medium text-[#6a6d73]">
          Cancelacion gratuita
        </div>
      </div>
    </article>
  );
}

function DesktopCatalog() {
  return (
    <div className="hidden md:block">
      <header className="border-b border-[#dfdfdf] bg-[#f7f7f7] px-10 py-4">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6">
          <Link href="/" className="text-[34px] font-semibold text-[#ff385c]">
            airbnb
          </Link>
          <Link
            href="/catalog"
            className="flex items-center gap-4 rounded-full border border-[#d1d1d1] bg-white px-5 py-3 text-[20px] text-[#242628] shadow-sm"
          >
            <span>Homes in Lima</span>
            <span className="text-[#b4b4b4]">|</span>
            <span>Jul 23 - 24</span>
            <span className="text-[#b4b4b4]">|</span>
            <span>2 guests</span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e31c5f] text-white">⌕</span>
          </Link>
          <div className="text-[20px] font-medium text-[#222325]">Become a host</div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1320px] grid-cols-[1fr_420px] gap-8 px-10 py-8">
        <div>
          <h1 className="mb-4 text-[36px] font-semibold text-[#222325]">Over 1,000 homes</h1>
          <div className="grid grid-cols-2 gap-5">
            {results.map((card) => (
              <article key={card.title} className="overflow-hidden rounded-3xl bg-[#f8f8f8] p-3">
                <Link href={`/rooms/${card.roomId}`} className="group relative block overflow-hidden rounded-3xl">
                  <Image
                    src={card.image}
                    alt={card.title}
                    width={600}
                    height={420}
                    className="h-[220px] w-full object-cover transition group-hover:scale-[1.01]"
                  />
                </Link>
                <h2 className="mt-3 text-[26px] font-semibold text-[#202124]">{card.title}</h2>
                <p className="text-[18px] text-[#65686d]">{card.subtitle}</p>
                <p className="text-[18px] text-[#65686d]">{card.details}</p>
                <p className="mt-2 text-[20px] font-medium text-[#242628]">{card.price}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="sticky top-8 h-[740px] overflow-hidden rounded-3xl bg-[#dfdfdf]">
          <Image
            src="/maps/results-map-google.png"
            alt="Mapa de resultados"
            width={1864}
            height={1288}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <>
      <DesktopCatalog />

      <main className="mx-auto min-h-screen w-full max-w-[430px] bg-[#ececec] pb-36 md:hidden">
        <MobileCatalogTop />

        <section className="pb-4">
          {results.map((card) => (
            <ResultItem key={card.title} card={card} />
          ))}
        </section>

        <button className="fixed bottom-28 left-1/2 z-30 -translate-x-1/2 rounded-full bg-[#222325] px-6 py-3 text-[16px] font-semibold text-white shadow-lg">
          Mapa  🗺️
        </button>

        <MobileBottomNav />
      </main>
    </>
  );
}
