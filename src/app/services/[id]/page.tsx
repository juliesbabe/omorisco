import Link from "next/link";

export const instant = false;

export function generateStaticParams() {
  return [
    { id: "road" },
    { id: "sea" },
    { id: "air" },
    { id: "warehouse" },
    { id: "relocation" },
    { id: "corporate" },
  ];
}

const WHATSAPP = "2349040488390";

const services = [
  {
    id: "road",
    title: "🚚 Road Haulage",
    short: "Interstate trucking and container haulage across Nigeria",
    img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1600&auto=format&fit=crop",
    details: [
      "Container haulage from Lagos ports to all states",
      "Bulk goods, equipment and building materials",
      "Interstate delivery for businesses and individuals",
      "Driver updates on WhatsApp during the trip",
    ],
    price: "Price depends on distance, weight and truck size. Request a quote for exact price.",
  },
  {
    id: "sea",
    title: "🚢 Sea Freight & Clearing",
    short: "Port clearing from Apapa, Tin Can and Lekki",
    img: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1600&auto=format&fit=crop",
    details: [
      "Container clearing support",
      "Haulage from port to warehouse or final destination",
      "Import and export logistics support",
      "Nationwide delivery after clearing",
    ],
    price: "Price depends on container size and destination.",
  },
  {
    id: "air",
    title: "✈️ Air Freight",
    short: "Fast air cargo for urgent shipments",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
    details: [
      "Urgent cargo delivery",
      "Airport pickup and door delivery",
      "Good for electronics and valuable goods",
      "Fast interstate movement",
    ],
    price: "Price depends on weight and destination.",
  },
  {
    id: "warehouse",
    title: "🏭 Warehousing & Distribution",
    short: "Safe storage and nationwide distribution",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop",
    details: [
      "Short and long term storage",
      "Sorting and packaging",
      "Distribution to customers and branches",
      "Inventory updates",
    ],
    price: "Price depends on space and duration.",
  },
  {
    id: "relocation",
    title: "🏠 Relocation & Interstate Delivery",
    short: "House, office and goods delivery between states",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
    details: [
      "House and office relocation",
      "Furniture and personal goods",
      "Careful loading and offloading support",
      "Delivery to any state in Nigeria",
    ],
    price: "Price depends on load size and distance.",
  },
  {
    id: "corporate",
    title: "🏢 Corporate Logistics",
    short: "Contracts for companies, traders and e-commerce",
    img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop",
    details: [
      "Regular weekly or monthly haulage",
      "Dedicated support on WhatsApp",
      "Nationwide branch distribution",
      "Flexible payment for trusted partners",
    ],
    price: "Custom contract pricing. Talk to us on WhatsApp.",
  },
];

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = services.find((s) => s.id === id) || services[0];

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#DFF3FF] via-[#BFE7FF] to-[#EAF7FF] text-[#0A2342]">
      <header className="bg-[#0A2342] text-white w-full px-4 md:px-6 py-4">
        <div className="w-full flex items-center justify-between gap-3">
          <Link
            href="/services"
            className="bg-white text-[#0A2342] font-bold px-4 py-2 rounded-full shrink-0"
          >
            ← Back to Services
          </Link>

          <Link href="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/logo.webp"
              alt="Omorisco Logo"
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover bg-white"
            />
            <div className="hidden sm:block">
              <b className="text-lg md:text-xl block leading-tight">
                OMORISCO <span className="text-orange-500">HAULAGE</span>
              </b>
              <span className="text-xs text-blue-200">Haulage and Logistics at its Best</span>
            </div>
          </Link>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-5 py-8">
        <div className="bg-white rounded-3xl shadow overflow-hidden">
          <img
            src={service.img}
            alt={service.title}
            className="w-full h- md:h- object-contain bg-[#0A2342]"
          />

          <div className="p-6 md:p-10">
            <h1 className="text-3xl md:text-5xl font-black">{service.title}</h1>
            <p className="text-gray-600 text-lg mt-3">{service.short}</p>

            <ul className="mt-6 space-y-3 text-lg">
              {service.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="text-orange-500 font-black">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 bg-sky-50 border border-sky-200 rounded-2xl p-5">
              <b>Price guide:</b> {service.price}
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                  `Hello Omorisco, I want ${service.title}. Please give me details and price.`
                )}`}
                target="_blank"
                className="bg-green-500 text-white font-bold px-6 py-3 rounded-full"
              >
                Request on WhatsApp
              </a>
              <Link href="/#quote" className="bg-orange-500 text-white font-bold px-6 py-3 rounded-full">
                Get a Quote →
              </Link>
              <Link href="/track" className="bg-[#0A2342] text-white font-bold px-6 py-3 rounded-full">
                Track Shipment
              </Link>
            </div>
          </div>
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