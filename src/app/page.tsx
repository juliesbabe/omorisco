"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, WHATSAPP_NUMBER } from "@/lib/supabase";

const slides = [
  {
    id: "road",
    title: "🚚 Road Haulage",
    text: "Interstate trucking and 20ft/40ft container haulage from Lagos ports, warehouses and factories to every state in Nigeria, with careful loading and WhatsApp updates.",
    img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1800&auto=format&fit=crop",
  },
  {
    id: "sea",
    title: "🚢 Sea Freight & Clearing",
    text: "Clearing support from Apapa, Tin Can and Lekki ports, plus container haulage and final delivery to your warehouse, shop, factory or home anywhere in Nigeria.",
    img: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1800&auto=format&fit=crop",
  },
  {
    id: "air",
    title: "✈️ Air Freight",
    text: "Fast air cargo for urgent, valuable and time-sensitive goods like electronics, spare parts and business supplies, with airport pickup and door delivery support.",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1800&auto=format&fit=crop",
  },
  {
    id: "warehouse",
    title: "🏭 Warehousing & Distribution",
    text: "Safe short-term and long-term storage in Lagos with sorting, packaging, inventory handling and nationwide distribution to customers and branches.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1800&auto=format&fit=crop",
  },
  {
    id: "relocation",
    title: "🏠 Relocation & Interstate Delivery",
    text: "Careful house, office and shop relocation within Lagos and between states, for furniture, electronics, personal belongings and business goods.",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1800&auto=format&fit=crop",
  },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup_city: "",
    delivery_city: "",
    cargo_type: "General Goods",
    weight: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [trackNo, setTrackNo] = useState("");
  const [tracked, setTracked] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  async function submitQuote(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    const { error } = await supabase.from("enquiries").insert({
      ...form,
      type: "quote",
      status: "new",
    });
    setSending(false);
    if (error) {
      alert("Could not save. Please try again.");
      console.log(error);
      return;
    }
    const text = encodeURIComponent(
      `Hello Omorisco,\n\nI want a haulage quote.\nName: ${form.name}\nPhone: ${form.phone}\nFrom: ${form.pickup_city}\nTo: ${form.delivery_city}\nCargo: ${form.cargo_type}\nWeight/Size: ${form.weight}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
    alert("Saved successfully. WhatsApp is opening now.");
  }

  const inputClass =
    "w-full border border-gray-300 rounded-xl px-4 py-3 text-black";

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#DFF3FF] via-[#BFE7FF] to-[#EAF7FF] text-[#0A2342]">
      <header className="sticky top-0 z-20 bg-[#0A2342] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo.webp"
            alt="Omorisco Logo"
            className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover bg-white shadow"
          />
          <div>
            <b className="text-xl md:text-2xl tracking-wide block leading-tight">
              OMORISCO <span className="text-orange-500">HAULAGE</span>
            </b>
            <span className="text-xs md:text-sm text-blue-200">
              Haulage and Logistics at its Best
            </span>
          </div>
        </Link>
        <nav className="flex flex-wrap gap-2 text-sm font-bold">
          <Link className="px-3 py-2 rounded-full hover:bg-orange-500" href="/">Home</Link>
          <Link className="px-3 py-2 rounded-full hover:bg-orange-500" href="/services">Services</Link>
          <a className="px-3 py-2 rounded-full hover:bg-orange-500" href="#about">About</a>
          <Link className="px-3 py-2 rounded-full hover:bg-orange-500" href="/track">Track</Link>
          <a className="px-3 py-2 rounded-full hover:bg-orange-500" href="#quote">Quote</a>
          <a className="px-3 py-2 rounded-full hover:bg-orange-500" href="#contact">Contact</a>
          <Link className="px-3 py-2 rounded-full bg-orange-500" href="/download">Download App</Link>
        </nav>
      </header>

      <section id="home" className="relative text-white overflow-hidden">
        <div
          className="min-h- bg-contain bg-no-repeat bg-center bg-[#0A2342] transition-all duration-700 flex items-center"
          style={{
            backgroundImage: `linear-gradient(rgba(10,35,66,0.78), rgba(10,35,66,0.78)), url('${slides[slide].img}')`,
          }}
        >
          <div className="max-w-6xl mx-auto px-5 py-20 text-center w-full">
            <img
              src="/logo.webp"
              alt="Omorisco Logo"
              className="w-36 h-36 md:w-44 md:h-44 object-cover rounded-3xl bg-white mx-auto shadow-2xl"
            />
            <p className="text-orange-400 font-bold mt-6">
              RC: 7313262 • SHIPS NATIONWIDE
            </p>
            <h1 className="text-4xl md:text-6xl font-black mt-3">
              We Move Nigeria.
              <br />
              Fast, Safe, Nationwide.
            </h1>

            <Link
              href={`/services/${slides[slide].id}`}
              className="block mt-6 bg-white/10 backdrop-blur rounded-2xl px-5 py-4 max-w-2xl mx-auto hover:bg-white/20"
            >
              <h2 className="text-2xl md:text-3xl font-black">
                {slides[slide].title}
              </h2>
              <p className="text-blue-100 mt-1">{slides[slide].text}</p>
              <span className="inline-block mt-3 bg-orange-500 text-white font-bold px-4 py-2 rounded-full text-sm">
                Open This Service →
              </span>
            </Link>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#quote" className="bg-orange-500 text-white font-bold px-6 py-3 rounded-full">
                Get a Quote →
              </a>
              <Link href="/download" className="bg-green-600 text-white font-bold px-6 py-3 rounded-full">
                Download Android App
              </Link>              <Link href="/services" className="bg-white text-[#0A2342] font-bold px-6 py-3 rounded-full">
                View All Services
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Omorisco, I want to make an enquiry.")}`}
                target="_blank"
                className="bg-green-500 text-white font-bold px-6 py-3 rounded-full"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="flex justify-center gap-2 mt-8">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  onClick={() => setSlide(i)}
                  className={`h-3 rounded-full transition-all ${
                    i === slide ? "w-10 bg-orange-500" : "w-3 bg-white/60"
                  }`}
                  aria-label={s.title}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-5 py-10">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className="text-3xl font-black">
            Our <span className="text-orange-500">Services</span>
          </h2>
          <Link href="/services" className="bg-[#0A2342] text-white font-bold px-5 py-2 rounded-full">
            Open Services Page →
          </Link>
        </div>
        <p className="text-gray-700 mt-2">Click any service. It will open on a full page.</p>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {slides.map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.id}`}
              className="bg-white rounded-2xl shadow overflow-hidden block hover:scale-[1.02] transition"
            >
              <img src={s.img} alt={s.title} className="w-full h-40 object-contain bg-[#0A2342]" />
              <div className="p-5">
                <h3 className="font-bold">{s.title}</h3>
                <p className="text-gray-600 mt-2">{s.text}</p>
                <span className="inline-block mt-4 bg-orange-500 text-white font-bold px-4 py-2 rounded-full text-sm">
                  Open Service →
                </span>
              </div>
            </Link>
          ))}
          <Link href="/services/corporate" className="bg-[#0A2342] text-white rounded-2xl shadow p-6 flex flex-col justify-center">
            <h3 className="font-bold text-xl">🏢 Corporate Logistics</h3>
            <p className="text-blue-100 mt-2">
              Dedicated logistics contracts for companies, manufacturers, distributors, traders and e-commerce businesses that move goods regularly across Nigeria.
            </p>
            <span className="mt-4 bg-orange-500 text-center font-bold px-4 py-2 rounded-full">
              Open Service →
            </span>
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-4 grid md:grid-cols-4 gap-4 text-center">
        {[
          ["36 + FCT", "States Covered"],
          ["Road • Sea • Air", "Full Coverage"],
          ["Safe & Secure", "Handled With Care"],
          ["RC: 7313262", "Registered Company"],
        ].map(([a, b]) => (
          <div key={a} className="bg-white rounded-2xl p-5 shadow">
            <b className="text-orange-500 text-xl block">{a}</b>
            <span className="text-gray-600">{b}</span>
          </div>
        ))}
      </section>

      <section id="about" className="max-w-7xl w-full mx-auto px-5 md:px-10 py-10">
        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 items-start">
          <div>
            <h2 className="text-3xl font-black">
              About <span className="text-orange-500">Omorisco</span>
            </h2>
            <p className="mt-3 text-gray-600 leading-8">
              Omorisco Haulage and Logistics Company Limited is a Nigerian logistics company based in
              Ikeja Industrial Estate, Lagos, serving customers across all 36 states and the FCT. We help
              importers, traders, manufacturers, companies and individuals move goods safely from Lagos
              ports, airports, warehouses, factories and markets to homes, shops, offices, construction
              sites and business branches nationwide.
            </p>
            <p className="mt-3 text-gray-600 leading-8">
              From container haulage and port clearing support to warehousing, relocation, air freight and
              corporate logistics contracts, our goal is simple: reduce the stress of moving goods in Nigeria
              through clear pricing, honest communication, careful handling and dependable delivery.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-white rounded-2xl shadow p-5 border-t-4 border-orange-500">
                <h3 className="font-black text-lg">Our Mission</h3>
                <p className="text-gray-600 leading-7 mt-2">
                  To move goods safely, on time and at fair prices, while giving every customer clear
                  updates and peace of mind from pickup to final delivery.
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow p-5 border-t-4 border-blue-600">
                <h3 className="font-black text-lg">Our Vision</h3>
                <p className="text-gray-600 leading-7 mt-2">
                  To become one of Nigeria&apos;s most trusted logistics brands, known for reliability,
                  honesty and excellent service in haulage and distribution nationwide.
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow p-5 border-t-4 border-green-600">
                <h3 className="font-black text-lg">Our Promise</h3>
                <p className="text-gray-600 leading-7 mt-2">
                  Clear pricing before loading, honest updates during the journey, and cargo treated
                  with the same care as our own property.
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow p-5 border-t-4 border-yellow-500">
                <h3 className="font-black text-lg">Our Values</h3>
                <p className="text-gray-600 leading-7 mt-2">
                  Safety first, integrity in pricing, respect for customers, responsibility for every
                  load, and commitment to delivering as promised.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-6 text-center">
              <div className="bg-[#0A2342] text-white rounded-2xl p-4">
                <b className="text-xl block">36</b>
                <span className="text-xs text-blue-200">States Served</span>
              </div>
              <div className="bg-orange-500 text-white rounded-2xl p-4">
                <b className="text-xl block">6</b>
                <span className="text-xs">Core Services</span>
              </div>
              <div className="bg-green-600 text-white rounded-2xl p-4">
                <b className="text-xl block">Mon-Sat</b>
                <span className="text-xs">8am to 6pm</span>
              </div>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1200&auto=format&fit=crop"
            alt="Warehouse logistics"
            className="w-full h-80 object-contain bg-[#0A2342] rounded-3xl shadow"
          />
        </div>
      </section>

      <section id="quote" className="max-w-4xl mx-auto px-5 py-10">
        <h2 className="text-3xl font-black">
          Get a <span className="text-orange-500">Quote</span>
        </h2>
        <p className="text-gray-600 mt-2">
          Fill this form. It will save in our database and open WhatsApp.
        </p>
        <form onSubmit={submitQuote} className="bg-white rounded-2xl shadow p-6 mt-6 space-y-4">
          <input required placeholder="Your name" className={inputClass}
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required placeholder="Your phone number" className={inputClass}
            value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <div className="grid md:grid-cols-2 gap-4">
            <input required placeholder="Pickup city e.g. Lagos" className={inputClass}
              value={form.pickup_city} onChange={(e) => setForm({ ...form, pickup_city: e.target.value })} />
            <input required placeholder="Delivery city e.g. Abuja" className={inputClass}
              value={form.delivery_city} onChange={(e) => setForm({ ...form, delivery_city: e.target.value })} />
          </div>
          <select className={inputClass} value={form.cargo_type}
            onChange={(e) => setForm({ ...form, cargo_type: e.target.value })}>
            <option>General Goods</option>
            <option>Container</option>
            <option>Electronics</option>
            <option>Furniture / Relocation</option>
            <option>Bulk / Industrial</option>
            <option>Other</option>
          </select>
          <input placeholder="Weight / Size e.g. 2 tons" className={inputClass}
            value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
          <textarea placeholder="Extra message" className={inputClass}
            value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <button disabled={sending} className="w-full bg-orange-500 text-white font-bold py-3 rounded-full">
            {sending ? "Saving..." : "Save & Send on WhatsApp →"}
          </button>
        </form>

        <div className="bg-white rounded-2xl shadow p-6 mt-6">
          <h3 className="font-bold text-xl">Track your shipment</h3>
          <p className="text-gray-600 mt-1">Open the full Track page for live tracking.</p>
          <Link href="/track" className="inline-block mt-4 bg-[#0A2342] text-white font-bold px-6 py-3 rounded-full">
            Open Track Page →
          </Link>
          <div className="flex gap-2 mt-5">
            <input placeholder="e.g. OMR-12345" className={inputClass}
              value={trackNo} onChange={(e) => setTrackNo(e.target.value)} />
            <button onClick={() => setTracked(true)}
              className="bg-[#0A2342] text-white font-bold px-5 rounded-xl">
              Track
            </button>
          </div>
          {tracked && (
            <div className="mt-4 border-l-4 border-orange-500 pl-4 space-y-2">
              <p><b>Tracking:</b> {trackNo || "OMR-12345"}</p>
              <p>✅ Booking Confirmed</p>
              <p>🚚 In Transit</p>
              <p>📍 Arriving Soon, driver will call you</p>
            </div>
          )}
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-5 py-10">
        <div className="bg-[#0A2342] text-white rounded-3xl p-8">
          <h2 className="text-3xl font-black">
            Contact <span className="text-orange-400">Us</span>
          </h2>
          <p className="mt-3 text-blue-100">
            Lagos, Nigeria, serving nationwide.
            <br />
            WhatsApp: +234 904 048 8390
            <br />
            Email: <a href="mailto:info@omoriscologistics.com" className="underline">info@omoriscologistics.com</a>
            <br />
            Mon to Sat, 8am to 6pm
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Omorisco, I want to make an enquiry.")}`}
            target="_blank"
            className="inline-block mt-5 bg-green-500 text-white font-bold px-6 py-3 rounded-full"
          >
            Message Us on WhatsApp
          </a>
        </div>
      </section>

      <footer className="bg-[#0A2342] text-white text-center px-5 py-8">
        <Link href="/">
          <img src="/logo.webp" alt="Omorisco Logo" className="w-20 h-20 object-cover rounded-2xl bg-white mx-auto" />
        </Link>
        <b className="block mt-3">OMORISCO HAULAGE AND LOGISTICS COMPANY LIMITED</b>
        <p className="text-blue-200 mt-2">
          Haulage and Logistics at its Best • Ships Nationwide
        </p>
      </footer>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        className="fixed bottom-5 right-5 bg-green-500 text-white font-bold px-5 py-3 rounded-full shadow-lg z-20"
      >
        💬 WhatsApp Us
      </a>
    </main>
  );
}
