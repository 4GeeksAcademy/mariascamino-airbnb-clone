import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type RoomDetail = {
  id: string;
  title: string;
  location: string;
  summary: string;
  specs: string;
  rating: string;
  reviews: string;
  host: string;
  hostMeta: string;
  priceNow: string;
  priceOld: string;
  hero: string;
  gallery: string[];
};

const rooms: RoomDetail[] = [
  {
    id: "armas",
    title: "Armas",
    location: "Alojamiento entero: vivienda rentada en Arequipa, Peru",
    summary: "10 huespedes · 3 habitaciones · 5 camas · 2 banos",
    specs: "Favorito entre huespedes",
    rating: "4.88",
    reviews: "34",
    host: "Jeferson Omar",
    hostMeta: "Superanfitrion · 4 anos anfitrionando",
    priceNow: "$915 USD",
    priceOld: "$1,043 USD",
    hero: "/listings/departamento-cayma.jpg",
    gallery: [
      "/listings/departamento-cayma.jpg",
      "/properties/home-1.jpg",
      "/listings/departamento-cayma.jpg",
      "/properties/home-2.jpg",
      "/properties/home-3.jpg",
    ],
  },
  {
    id: "cayma",
    title: "Apartamento en Cayma",
    location: "Alojamiento entero: departamento premium en Cayma, Peru",
    summary: "8 huespedes · 3 habitaciones · 4 camas · 2 banos",
    specs: "Favorito entre huespedes",
    rating: "4.95",
    reviews: "57",
    host: "Daniel Ramos",
    hostMeta: "Superanfitrion · 3 anos anfitrionando",
    priceNow: "$494 USD",
    priceOld: "$537 USD",
    hero: "/properties/home-4.jpg",
    gallery: [
      "/properties/home-4.jpg",
      "/properties/home-1.jpg",
      "/properties/home-6.jpg",
      "/properties/home-2.jpg",
      "/properties/home-3.jpg",
    ],
  },
  {
    id: "sachaca",
    title: "Alojamiento en Sachaca",
    location: "Alojamiento entero: casa con piscina en Sachaca, Peru",
    summary: "12 huespedes · 6 habitaciones · 7 camas · 5 banos",
    specs: "Favorito entre huespedes",
    rating: "4.88",
    reviews: "104",
    host: "Wilmarie Perez",
    hostMeta: "Anfitriona verificada · 5 anos anfitrionando",
    priceNow: "$993 USD",
    priceOld: "$1,120 USD",
    hero: "/properties/home-5.jpg",
    gallery: [
      "/properties/home-5.jpg",
      "/properties/home-3.jpg",
      "/properties/home-2.jpg",
      "/properties/home-1.jpg",
      "/properties/home-4.jpg",
    ],
  },
];

function findRoom(id: string) {
  return rooms.find((room) => room.id === id);
}

export default async function RoomDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const room = findRoom(id);

  if (!room) {
    notFound();
  }

  return (
    <>
      <header className="hidden border-b border-[#dedede] bg-[#f7f7f7] px-10 py-4 md:block">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between">
          <Link href="/" className="text-[34px] font-semibold text-[#ff385c]">
            airbnb
          </Link>
          <Link
            href="/catalog"
            className="flex items-center gap-4 rounded-full border border-[#d1d1d1] bg-white px-5 py-3 text-[20px] text-[#242628] shadow-sm"
          >
            <span>Anywhere</span>
            <span className="text-[#b4b4b4]">|</span>
            <span>Anytime</span>
            <span className="text-[#b4b4b4]">|</span>
            <span>Add guests</span>
          </Link>
          <div className="text-[20px] font-medium text-[#222325]">Become a host</div>
        </div>
      </header>

      <main className="mx-auto min-h-screen w-full max-w-[430px] bg-[#ececec] pb-56 md:max-w-[1320px] md:px-10 md:pb-20">
        <section className="hidden py-8 md:block">
          <h1 className="mb-6 text-4xl font-semibold leading-tight text-[#202124]">{room.title}</h1>
          <div className="grid grid-cols-4 gap-2 overflow-hidden rounded-3xl">
            <div className="col-span-2 row-span-2">
              <Image src={room.gallery[0]} alt={room.title} width={1200} height={900} className="h-full min-h-[420px] w-full object-cover" />
            </div>
            <Image src={room.gallery[1]} alt={`${room.title} foto 2`} width={600} height={450} className="h-[209px] w-full object-cover" />
            <Image src={room.gallery[2]} alt={`${room.title} foto 3`} width={600} height={450} className="h-[209px] w-full object-cover" />
            <Image src={room.gallery[3]} alt={`${room.title} foto 4`} width={600} height={450} className="h-[209px] w-full object-cover" />
            <Image src={room.gallery[4]} alt={`${room.title} foto 5`} width={600} height={450} className="h-[209px] w-full object-cover" />
          </div>
        </section>

        <section className="md:hidden">
          <div className="relative">
            <Image src={room.hero} alt={room.title} width={860} height={560} className="h-[390px] w-full object-cover" />
            <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
              <Link href="/catalog" className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-[#202124]">
                ←
              </Link>
              <div className="flex items-center gap-3">
                <button className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-[#202124]">⤴</button>
                <button className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-[#202124]">♡</button>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 pt-6 md:grid md:grid-cols-[1fr_420px] md:gap-8 md:px-0 md:pt-10">
          <div>
            <h1 className="text-[54px] font-semibold leading-[1.05] text-[#202124] md:hidden">{room.title}</h1>
            <p className="mt-3 text-[18px] leading-[1.3] text-[#64676c] md:mt-0 md:text-lg">{room.location}</p>
            <p className="mt-1 text-[18px] leading-[1.3] text-[#64676c] md:text-lg">{room.summary}</p>

            <div className="mt-6 grid grid-cols-3 rounded-2xl border border-[#d8d8d8] bg-[#efefef] p-4 text-center md:max-w-[820px] md:p-5">
              <div>
                <div className="text-[36px] font-semibold md:text-3xl">{room.rating}</div>
                <div className="text-[14px] md:text-xs">★★★★★</div>
              </div>
              <div className="border-x border-[#cfcfcf] px-3 text-[18px] font-semibold md:text-xl">{room.specs}</div>
              <div>
                <div className="text-[36px] font-semibold md:text-3xl">{room.reviews}</div>
                <div className="text-[16px] font-semibold md:text-sm">Resenas</div>
              </div>
            </div>

            <div className="mt-6 border-y border-[#d7d7d7] py-6">
              <div className="text-[42px] font-semibold text-[#202124] md:text-3xl">Anfitrion: {room.host}</div>
              <div className="text-[31px] text-[#6a6d72] md:text-xl">{room.hostMeta}</div>
            </div>

            <div className="space-y-6 py-7 text-[#222325] md:max-w-[820px]">
              <div>
                <h2 className="text-[44px] font-semibold md:text-3xl">Valoraciones perfectas de familias</h2>
                <p className="text-[32px] leading-[1.28] text-[#6b6e73] md:text-xl">
                  El ano pasado, el 100 % de las familias que se quedaron aqui dejaron una valoracion general de 5 estrellas.
                </p>
              </div>
              <div>
                <h2 className="text-[44px] font-semibold md:text-3xl">Llegada autonoma</h2>
                <p className="text-[32px] leading-[1.28] text-[#6b6e73] md:text-xl">
                  Realiza tu llegada facilmente mediante la caja de seguridad para llaves.
                </p>
              </div>
            </div>
          </div>

          <aside className="hidden md:block">
            <div className="sticky top-8 rounded-3xl border border-[#dddddd] bg-[#f8f8f8] p-6 shadow-sm">
              <div className="text-xl text-[#575a5f]">
                <span className="mr-2 line-through">{room.priceOld}</span>
                <span className="font-semibold text-[#232528]">{room.priceNow}</span> por 5 noches
              </div>
              <button className="mt-5 w-full rounded-full bg-[#e31c5f] py-3 text-xl font-semibold text-white">
                Reserva
              </button>
            </div>
          </aside>
        </section>

        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#d7d7d7] bg-[#efefef] px-4 pb-5 pt-3 md:hidden">
          <div className="mx-auto max-w-[430px]">
            <div className="text-[22px] text-[#53565c]">
              <span className="mr-2 line-through">{room.priceOld}</span>
              <span className="font-semibold text-[#232528]">{room.priceNow}</span>
            </div>
            <div className="text-[16px] text-[#66696f]">Por 5 noches · 5 - 10 de oct</div>
            <div className="mt-2 inline-block rounded-full bg-[#e7e7e7] px-3 py-1 text-[14px] font-medium text-[#6a6d73]">
              Cancelacion gratuita
            </div>
            <button className="mt-3 w-full rounded-full bg-[#e40064] py-3 text-[22px] font-semibold text-white">Reserva</button>
          </div>
        </div>
      </main>
    </>
  );
}
