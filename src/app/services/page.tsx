"use client";

import Link from "next/link";

const WHATSAPP = "2349040488390";

const services = [
  {
    id: "road",
    title: "🚚 Road Haulage",
    short: "Reliable interstate trucking and container haulage from Lagos ports, warehouses and factories to every state in Nigeria. We move containers, bulk goods, building materials, machinery, farm produce and general cargo with careful loading, experienced drivers and WhatsApp updates during the journey.",
    points: ["20ft and 40ft container haulage", "Interstate delivery to all 36 states", "Bulk, industrial and building materials"],
    img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "sea",
    title: "🚢 Sea Freight & Clearing",
    short: "Professional clearing support and haulage from Apapa, Tin Can Island and Lekki Deep Sea Port. From container examination and documentation support to loading and final delivery to your warehouse, shop, factory or home anywhere in Nigeria.",
    points: ["Apapa, Tin Can and Lekki port support", "Container haulage after clearing", "Import and export logistics support"],
    img: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "air",
    title: "✈️ Air Freight",
    short: "Fast air cargo service for urgent, valuable and time-sensitive shipments. Ideal for electronics, spare parts, medical items, documents, fashion goods and business supplies that cannot wait for road transport, with airport pickup and door delivery support.",
    points: ["Urgent and valuable cargo", "Airport pickup and door delivery", "Fast interstate movement"],
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "warehouse",
    title: "🏭 Warehousing & Distribution",
    short: "Safe short-term and long-term storage in Lagos with sorting, packaging, inventory handling and nationwide distribution. Perfect for importers, traders, manufacturers and e-commerce sellers who need goods stored properly and delivered to customers or branches on demand.",
    points: ["Short and long term storage", "Sorting, packaging and inventory", "Distribution to customers and branches"],
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "relocation",
    title: "🏠 Relocation & Interstate Delivery",
    short: "Careful house, office and shop relocation within Lagos and between states. We help move furniture, electronics, personal belongings, office equipment and business goods with proper arrangement in the truck to reduce damage and stress during your move.",
    points: ["House, office and shop relocation", "Furniture and personal goods", "Careful loading support"],
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "corporate",
    title: "🏢 Corporate Logistics",
    short: "Dedicated logistics contracts for companies, manufacturers, distributors, traders and e-commerce businesses that move goods regularly. Enjoy planned pickups, nationwide branch distribution, priority support on WhatsApp and flexible arrangements for trusted partners.",
    points: ["Weekly and monthly contracts", "Branch and customer distribution", "Priority WhatsApp support"],
    img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#DFF3FF] via-[#BFE7FF] to-[#EAF7FF] text-[#0A2342]">
      <header className="bg-[#0A2342] text-white px-5 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.webp" alt="Omorisco Logo" className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover bg-white" />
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

      <section className="max-w-7xl w-full mx-auto px-5 md:px-10 py-10">
        <Link href="/" className="inline-block bg-white font-bold px-4 py-2 rounded-full shadow mb-5">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-black">
          Our <span className="text-orange-500">Services</span>
        </h1>
        <p className="text-gray-700 mt-3 w-full text-lg leading-8">
          Omorisco Haulage and Logistics Company Limited provides complete logistics support for individuals,
          traders, importers, manufacturers and corporate organisations. Whether your goods are coming from the
          port, airport, warehouse, factory or another state, we help you move them safely, on time and at a fair price.
          Click any service below to see full details.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-7">
          {services.map((s) => (
            <Link key={s.id} href={`/services/${s.id}`} className="bg-white rounded-3xl shadow overflow-hidden block hover:scale-[1.02] transition">
              <img src={s.img} alt={s.title} className="w-full h-44 object-contain bg-[#0A2342]" />
              <div className="p-5">
                <h3 className="font-black text-xl">{s.title}</h3>
                <p className="text-gray-600 mt-2 leading-7">{s.short}</p>
                <ul className="mt-4 space-y-2 text-sm font-semibold text-[#0A2342]">
                  {s.points.map((point) => (
                    <li key={point}>✓ {point}</li>
                  ))}
                </ul>
                <span className="inline-block mt-5 bg-orange-500 text-white font-bold px-4 py-2 rounded-full text-sm">
                  Open Service →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <a href={`https://wa.me/${WHATSAPP}`} target="_blank" className="fixed bottom-5 right-5 bg-green-500 text-white font-bold px-5 py-3 rounded-full shadow-lg">
        💬 WhatsApp Us
      </a>
    </main>
  );
}