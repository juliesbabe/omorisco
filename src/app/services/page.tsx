"use client";

import Link from "next/link";

const WHATSAPP = "2349040488390";

const services = [
  {
    id: "road",
    title: "🚚 Road Haulage",
    short: "Interstate trucking and container haulage across Nigeria",
    img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "sea",
    title: "🚢 Sea Freight & Clearing",
    short: "Port clearing from Apapa, Tin Can and Lekki",
    img: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "air",
    title: "✈️ Air Freight",
    short: "Fast air cargo for urgent shipments",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "warehouse",
    title: "🏭 Warehousing & Distribution",
    short: "Safe storage and nationwide distribution",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "relocation",
    title: "🏠 Relocation & Interstate Delivery",
    short: "House, office and goods delivery between states",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "corporate",
    title: "🏢 Corporate Logistics",
    short: "Contracts for companies, traders and e-commerce",
    img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#DFF3FF] via-[#BFE7FF] to-[#EAF7FF] text-[#0A2342]">
      <header className="bg-[#0A2342] text-white px-5 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.webp"
              alt="Omorisco Logo"
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover bg-white"
            />
            <div>
              <b className="text-lg md:text-xl block leading-tight">
                OMORISCO <span className="text-orange-500">HAULAGE</span>
              </b>
              <span className="text-xs text-blue-200">Haulage and Logistics at its Best</span>
            </div>
          </Link>

          <nav className="flex gap-2 text-sm font-bold flex-wrap">
            <Link className="px-3 py-2 rounded-full hover:bg-orange-500" href="/">Home</Link>
            <Link className="px-3 py-2 rounded-full bg-orange-500" href="/services">Services</Link>
            <Link className="px-3 py-2 rounded-full hover:bg-orange-500" href="/track">Track</Link>
            <Link className="px-3 py-2 rounded-full hover:bg-orange-500" href="/#quote">Quote</Link>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-5 py-10">
        <Link href="/" className="inline-block bg-white font-bold px-4 py-2 rounded-full shadow mb-5">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-black">
          Our <span className="text-orange-500">Services</span>
        </h1>
        <p className="text-gray-700 mt-2">
          Click any service. It will open on a full page.
        </p>

        <div className="grid md:grid-cols-3 gap-5 mt-7">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.id}`}
              className="bg-white rounded-3xl shadow overflow-hidden block hover:scale-[1.02] transition"
            >
              <img
                src={s.img}
                alt={s.title}
                className="w-full h-44 object-contain bg-[#0A2342]"
              />
              <div className="p-5">
                <h3 className="font-black text-lg">{s.title}</h3>
                <p className="text-gray-600 mt-1">{s.short}</p>
                <span className="inline-block mt-4 bg-orange-500 text-white font-bold px-4 py-2 rounded-full text-sm">
                  Open Service →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        className="fixed bottom-5 right-5 bg-green-500 text-white font-bold px-5 py-3 rounded-full shadow-lg"
      >
        💬 WhatsApp Us
      </a>
    </main>
  );
}
