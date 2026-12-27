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
    intro: "Our Road Haulage service is built for customers who need goods moved safely by truck from Lagos to any part of Nigeria, or from one state to another. We handle 20ft and 40ft containers from the ports, bulk cargo from warehouses and factories, building materials for construction sites, machinery and equipment, agricultural produce, and general goods for traders and distributors. Every job starts with understanding your load, pickup point, destination and delivery timeline, so we can provide the right truck size and a clear price before loading begins.",
    details: [
      "20ft and 40ft container haulage from Apapa, Tin Can and Lekki ports",
      "Interstate trucking to all 36 states and the FCT",
      "Bulk goods, cement, iron, tiles, equipment and building materials",
      "Factory, warehouse and market pickup and delivery",
      "Careful loading arrangement to protect fragile and heavy items",
      "Experienced drivers who understand Nigerian interstate routes",
      "WhatsApp updates during loading, departure and arrival",
      "Delivery to homes, shops, warehouses, sites and company branches",
    ],
    who: "Importers, traders, manufacturers, construction companies, distributors, farmers, and individuals moving heavy or bulk goods between states.",
    process: ["Send load details on WhatsApp or Get a Quote form", "We confirm truck size, price and pickup time", "Goods are loaded and confirmed with photos where possible", "Driver moves and updates are shared during the trip", "Goods are delivered and confirmed at destination"],
    price: "Price depends on distance, weight, load size and truck type. Send pickup location, destination and load details for an exact quote.",
  },
  {
    id: "sea",
    title: "🚢 Sea Freight & Clearing",
    short: "Port clearing support from Apapa, Tin Can and Lekki",
    img: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1600&auto=format&fit=crop",
    intro: "Importing goods into Nigeria can be stressful when you do not understand port process, documentation, examination, terminal charges and haulage arrangement. Our Sea Freight and Clearing support helps importers move from container arrival to final delivery with better guidance and coordination. We support customers bringing in vehicles, machinery, electronics, building materials, household goods and general merchandise through Apapa, Tin Can Island and Lekki Deep Sea Port, then arrange haulage to Lagos or any state in Nigeria.",
    details: [
      "Clearing support for containers at Apapa, Tin Can and Lekki ports",
      "Guidance on documents needed before container arrival",
      "Coordination for examination, terminal and release process",
      "Container haulage from port to warehouse or final destination",
      "Import and export logistics support for businesses",
      "Delivery after clearing to any state in Nigeria",
      "Support for personal effects, machinery and general goods",
      "Regular updates so you know the stage of your container",
    ],
    who: "Importers, car dealers, machinery buyers, traders, Nigerians abroad sending goods home, and companies importing raw materials or equipment.",
    process: ["Send Bill of Lading and container details for review", "We advise on clearing cost and required documents", "Clearing process is followed up at the port", "Container is released and truck is arranged", "Goods are delivered to your chosen destination"],
    price: "Price depends on container size, type of goods, port, clearing charges and final delivery destination. Send container details for proper costing.",
  },
  {
    id: "air",
    title: "✈️ Air Freight",
    short: "Fast air cargo for urgent and valuable shipments",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
    intro: "When time is important, road transport may be too slow. Our Air Freight service helps customers move urgent and valuable cargo quickly by air, with support for airport pickup, handling and final door delivery. This service is suitable for electronics, phone accessories, spare parts, medical supplies, fashion items, documents, samples and business goods that must arrive fast to meet customer demand or avoid business delay.",
    details: [
      "Fast movement for urgent and time-sensitive cargo",
      "Airport pickup and door delivery support",
      "Suitable for electronics, spare parts and valuable goods",
      "Interstate air cargo arrangement within Nigeria",
      "Careful handling for fragile and high-value items",
      "Support for business samples and urgent restocking",
      "Clear communication from pickup to delivery",
      "Final delivery to home, office, shop or warehouse",
    ],
    who: "Online sellers, electronics dealers, hospitals, engineers, fashion businesses, companies waiting for spare parts, and anyone with urgent cargo.",
    process: ["Send item description, weight, size and destination", "We confirm air cargo cost and available schedule", "Goods are received and prepared for movement", "Cargo is flown and pickup is arranged", "Final delivery is completed to your address"],
    price: "Price depends on weight, size, value of goods and destination. Air freight is charged mainly by weight, so send exact weight for a quote.",
  },
  {
    id: "warehouse",
    title: "🏭 Warehousing & Distribution",
    short: "Safe storage, sorting and nationwide distribution",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop",
    intro: "Many businesses lose money because goods are stored in unsafe places, mixed up, damaged or difficult to distribute when customers order. Our Warehousing and Distribution service provides safe storage space in Lagos for importers, traders, manufacturers and e-commerce sellers. We help receive goods, sort them, keep basic inventory records, package orders where needed, and distribute to customers, distributors and branches across Nigeria when you are ready.",
    details: [
      "Short-term storage after port clearing or interstate arrival",
      "Long-term storage for traders and distributors",
      "Sorting goods by type, customer or destination",
      "Basic inventory updates on request",
      "Packaging support for distribution and delivery",
      "Nationwide distribution to customers and branches",
      "Suitable for bulk goods, cartons and general merchandise",
      "Flexible arrangement based on space and duration",
    ],
    who: "Importers without warehouse space, e-commerce sellers, manufacturers, distributors, traders, and companies supplying branches across Nigeria.",
    process: ["Tell us type of goods, quantity and storage duration", "We confirm space, price and delivery arrangement", "Goods are received and arranged in storage", "You request distribution when customers order", "Goods are dispatched and delivery is confirmed"],
    price: "Price depends on space needed, type of goods and storage duration. Distribution cost depends on destination and load size.",
  },
  {
    id: "relocation",
    title: "🏠 Relocation & Interstate Delivery",
    short: "House, office and goods delivery between states",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
    intro: "Moving to a new house, office or shop is stressful, especially when furniture, electronics and personal belongings must travel a long distance. Our Relocation and Interstate Delivery service helps families, workers, students, businesses and organisations move their property within Lagos or from one state to another. We arrange suitable truck size based on your load, support careful loading arrangement, and deliver to your new location with clear communication throughout the journey.",
    details: [
      "House relocation within Lagos and interstate",
      "Office, shop and business property movement",
      "Furniture, beds, wardrobes, sofas and dining sets",
      "Electronics, fridges, freezers, washing machines and TVs",
      "Personal belongings, boxes and household items",
      "Careful arrangement inside truck to reduce damage",
      "Loading and offloading support can be arranged",
      "Delivery to estates, homes, offices and warehouses",
    ],
    who: "Families relocating, workers transferred to another state, students, newly married couples, offices, shops and businesses changing location.",
    process: ["Send list or photos of items and both locations", "We recommend truck size and give clear price", "Pickup date and time are agreed", "Items are loaded carefully and journey begins", "Items are delivered to your new location"],
    price: "Price depends on load size, distance, truck type and whether loading support is needed. Send item list or photos for accurate quote.",
  },
  {
    id: "corporate",
    title: "🏢 Corporate Logistics",
    short: "Contracts for companies, traders and e-commerce",
    img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop",
    intro: "Businesses that move goods every week need a logistics partner they can trust, not a new driver search every time. Our Corporate Logistics service is designed for companies, manufacturers, distributors, wholesalers, supermarkets, construction firms and e-commerce businesses with regular movement needs. We plan pickups, support branch distribution, move stock between warehouses, deliver to customers and provide priority communication so your team always knows what is happening with each shipment.",
    details: [
      "Regular weekly or monthly haulage contracts",
      "Nationwide distribution to branches and distributors",
      "Warehouse to warehouse stock movement",
      "Factory pickup and customer delivery support",
      "Dedicated WhatsApp support for your team",
      "Planned scheduling for recurring deliveries",
      "Flexible payment arrangement for trusted partners",
      "Support for manufacturers, traders and e-commerce brands",
    ],
    who: "Companies, manufacturers, distributors, wholesalers, construction firms, supermarkets, online stores and organisations with regular logistics needs.",
    process: ["We discuss your regular routes, load type and volume", "A contract price and service plan are agreed", "Pickups are scheduled based on your operations", "Deliveries are tracked and updates are shared", "Monthly review and payment arrangement as agreed"],
    price: "Custom contract pricing based on routes, frequency, load size and service level. Talk to us on WhatsApp for a corporate proposal.",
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
          <Link href="/services" className="bg-white text-[#0A2342] font-bold px-4 py-2 rounded-full shrink-0">
            ← Back to Services
          </Link>
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <img src="/logo.webp" alt="Omorisco Logo" className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover bg-white" />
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
          <img src={service.img} alt={service.title} className="w-full h-64 md:h-96 object-contain bg-[#0A2342]" />

          <div className="p-6 md:p-10">
            <h1 className="text-3xl md:text-5xl font-black">{service.title}</h1>
            <p className="text-orange-600 font-bold text-lg mt-3">{service.short}</p>
            <p className="text-gray-700 text-lg leading-8 mt-5">{service.intro}</p>

            <h2 className="text-2xl font-black mt-9">What This Service Covers</h2>
            <ul className="mt-4 space-y-3 text-lg">
              {service.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="text-orange-500 font-black">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="grid md:grid-cols-2 gap-5 mt-9">
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5">
                <h3 className="font-black text-xl">Who This Is For</h3>
                <p className="text-gray-700 leading-7 mt-2">{service.who}</p>
              </div>
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5">
                <h3 className="font-black text-xl">Price Guide</h3>
                <p className="text-gray-700 leading-7 mt-2">{service.price}</p>
              </div>
            </div>

            <h2 className="text-2xl font-black mt-9">How It Works</h2>
            <ol className="mt-4 space-y-3 text-lg">
              {service.process.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="bg-[#0A2342] text-white font-black w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap gap-3 mt-9">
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

      <a href={`https://wa.me/${WHATSAPP}`} target="_blank" className="fixed bottom-5 right-5 bg-green-500 text-white font-bold px-5 py-3 rounded-full shadow-lg">
        💬 WhatsApp Us
      </a>
    </main>
  );
}