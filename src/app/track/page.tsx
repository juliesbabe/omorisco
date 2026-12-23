"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase, WHATSAPP_NUMBER } from "@/lib/supabase";

type Enquiry = {
  id: string;
  name: string;
  phone: string;
  pickup_city: string;
  delivery_city: string;
  cargo_type: string;
  status: string;
  created_at: string;
};

const steps = [
  { key: "new", label: "✅ Booking Received", text: "We received your request" },
  { key: "contacted", label: "📞 Confirmed", text: "Our team confirmed your shipment" },
  { key: "in_transit", label: "🚚 In Transit", text: "Your goods are on the road" },
  { key: "arriving", label: "📍 Arriving Soon", text: "Driver will call you soon" },
  { key: "delivered", label: "🎉 Delivered", text: "Shipment delivered successfully" },
];

function stepIndex(status: string) {
  const s = (status || "new").toLowerCase();
  if (s.includes("deliver")) return 4;
  if (s.includes("arriv")) return 3;
  if (s.includes("transit")) return 2;
  if (s.includes("contact") || s.includes("confirm")) return 1;
  return 0;
}

export default function TrackPage() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Enquiry | null>(null);
  const [message, setMessage] = useState("");

  async function trackShipment(e: React.FormEvent) {
    e.preventDefault();
    const value = search.trim();
    if (!value) return;

    setLoading(true);
    setResult(null);
    setMessage("");

    // Demo tracking for testing
    if (value.toUpperCase() === "OMR-12345") {
      setResult({
        id: "OMR-12345",
        name: "Demo Customer",
        phone: "0904 048 8390",
        pickup_city: "Lagos",
        delivery_city: "Abuja",
        cargo_type: "General Goods",
        status: "in_transit",
        created_at: new Date().toISOString(),
      });
      setLoading(false);
      return;
    }

    const cleanPhone = value.replace(/\s+/g, "");

    const { data, error } = await supabase
      .from("enquiries")
      .select("id,name,phone,pickup_city,delivery_city,cargo_type,status,created_at")
      .or(`phone.ilike.%${cleanPhone}%,id.eq.${value}`)
      .order("created_at", { ascending: false })
      .limit(1);

    setLoading(false);

    if (error || !data || data.length === 0) {
      setMessage(
        "We could not find that shipment. Check the phone number you used for the quote, or try demo code OMR-12345."
      );
      return;
    }

    setResult(data[0] as Enquiry);
  }

  const current = result ? stepIndex(result.status) : 0;

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#DFF3FF] via-[#BFE7FF] to-[#EAF7FF] text-[#0A2342]">
      <header className="bg-[#0A2342] text-white w-full px-4 md:px-6 py-4">
        <div className="w-full flex items-center justify-between gap-3">
          <Link
            href="/"
            className="bg-white text-[#0A2342] font-bold px-4 py-2 rounded-full shrink-0"
          >
            ← Back to Home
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

      <section className="max-w-4xl mx-auto px-5 py-10">
        <h1 className="text-4xl md:text-5xl font-black text-center">
          Track Your <span className="text-orange-500">Shipment</span>
        </h1>
        <p className="text-center text-gray-700 mt-3">
          Enter the phone number you used for your quote, or your tracking code.
          <br />
          For test, try: <b>OMR-12345</b>
        </p>

        <form
          onSubmit={trackShipment}
          className="bg-white rounded-3xl shadow p-6 mt-7 flex flex-col md:flex-row gap-3"
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Phone number or OMR-12345"
            className="flex-1 border border-gray-300 rounded-full px-5 py-3 text-black"
          />
          <button
            disabled={loading}
            className="bg-orange-500 text-white font-bold px-8 py-3 rounded-full"
          >
            {loading ? "Searching..." : "Track Now →"}
          </button>
        </form>

        {message && (
          <div className="bg-white border-l-4 border-red-500 rounded-2xl shadow p-5 mt-6">
            <p>{message}</p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hello Omorisco, I want to track my shipment. My number/code is ${search}`
              )}`}
              target="_blank"
              className="inline-block mt-4 bg-green-500 text-white font-bold px-5 py-2 rounded-full"
            >
              Ask on WhatsApp
            </a>
          </div>
        )}

        {result && (
          <div className="bg-white rounded-3xl shadow p-6 md:p-8 mt-6">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500">Shipment for</p>
                <h2 className="text-2xl font-black">{result.name}</h2>
                <p className="text-gray-600">{result.phone}</p>
              </div>
              <span className="bg-sky-100 text-[#0A2342] font-bold px-4 py-2 rounded-full h-fit">
                {result.pickup_city} → {result.delivery_city}
              </span>
            </div>

            <p className="mt-4">
              <b>Cargo:</b> {result.cargo_type}
              <br />
              <b>Status:</b> {result.status}
            </p>

            <div className="mt-7 space-y-4">
              {steps.map((step, i) => (
                <div key={step.key} className="flex gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-black shrink-0 ${
                      i <= current
                        ? "bg-orange-500 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <div className={i <= current ? "" : "opacity-50"}>
                    <b>{step.label}</b>
                    <p className="text-gray-600 text-sm">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-7">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hello Omorisco, I am tracking my shipment from ${result.pickup_city} to ${result.delivery_city}. My phone is ${result.phone}.`
                )}`}
                target="_blank"
                className="bg-green-500 text-white font-bold px-6 py-3 rounded-full"
              >
                Chat Driver Team on WhatsApp
              </a>
              <Link
                href="/services"
                className="bg-[#0A2342] text-white font-bold px-6 py-3 rounded-full"
              >
                View Services
              </Link>
            </div>
          </div>
        )}
      </section>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        className="fixed bottom-5 right-5 bg-green-500 text-white font-bold px-5 py-3 rounded-full shadow-lg"
      >
        💬 WhatsApp Us
      </a>
    </main>
  );
}
