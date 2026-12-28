"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Enquiry = {
  id: string;
  name: string;
  phone: string;
  pickup_city: string;
  delivery_city: string;
  cargo_type: string;
  weight: string;
  message: string;
  status: string;
  created_at: string;
};

const ADMIN_USERNAME =
  process.env.NEXT_PUBLIC_ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD =
  process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "omorisco123";

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [shipName, setShipName] = useState("");
  const [shipPhone, setShipPhone] = useState("");
  const [shipPickup, setShipPickup] = useState("");
  const [shipDelivery, setShipDelivery] = useState("");
  const [shipCargo, setShipCargo] = useState("");
  const [shipStatus, setShipStatus] = useState("new");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("omorisco_admin") === "yes") {
      setUnlocked(true);
    }
  }, []);

  useEffect(() => {
    if (unlocked) loadEnquiries();
  }, [unlocked]);

  async function loadEnquiries() {
    setLoading(true);
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) {
      alert("Could not load enquiries");
      console.log(error);
      return;
    }
    setEnquiries((data || []) as Enquiry[]);
  }

  function unlock(e: React.FormEvent) {
    e.preventDefault();
    if (
      username.trim().toLowerCase() === ADMIN_USERNAME.toLowerCase() &&
      password === ADMIN_PASSWORD
    ) {
      sessionStorage.setItem("omorisco_admin", "yes");
      setUnlocked(true);
      setError("");
    } else {
      setError("Wrong username or password. Try again.");
    }
  }

  function lock() {
    sessionStorage.removeItem("omorisco_admin");
    setUnlocked(false);
    setUsername("");
    setPassword("");
  }

  async function createShipment(e: React.FormEvent) {
    e.preventDefault();
    if (!shipName.trim() || !shipPhone.trim() || !shipPickup.trim() || !shipDelivery.trim()) { alert("Fill name, phone, pickup and delivery"); return; }
    setCreating(true);
    const { error } = await supabase.from("enquiries").insert({ name: shipName.trim(), phone: shipPhone.trim(), pickup_city: shipPickup.trim(), delivery_city: shipDelivery.trim(), cargo_type: shipCargo.trim() || "General Goods", weight: "", message: "Created by admin for tracking", status: shipStatus });
    setCreating(false);
    if (error) { alert("Could not create shipment"); console.log(error); return; }
    alert("Shipment created. Client can track with phone number " + shipPhone.trim());
    setShipName(""); setShipPhone(""); setShipPickup(""); setShipDelivery(""); setShipCargo(""); setShipStatus("new");
    loadEnquiries();
  }
  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);
    if (error) {
      alert("Could not update status");
      console.log(error);
      return;
    }
    loadEnquiries();
  }

  if (!unlocked) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#DFF3FF] via-[#BFE7FF] to-[#EAF7FF] text-[#0A2342] flex items-center justify-center px-5">
        <form onSubmit={unlock} className="bg-white rounded-3xl shadow p-8 w-full max-w-md text-center">
          <Link href="/">
            <img src="/logo.webp" alt="Omorisco Logo" className="w-24 h-24 rounded-3xl object-cover bg-white mx-auto shadow" />
          </Link>
          <h1 className="text-3xl font-black mt-5">
            Admin <span className="text-orange-500">Login</span>
          </h1>
          <p className="text-gray-600 mt-2">Enter username and password to see customer enquiries.</p>

          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Admin username"
            autoComplete="username"
            className="w-full border border-gray-300 rounded-full px-5 py-3 mt-6 text-black text-center"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            autoComplete="current-password"
            className="w-full border border-gray-300 rounded-full px-5 py-3 mt-3 text-black text-center"
          />

          {error && <p className="text-red-600 font-bold mt-3">{error}</p>}

          <button className="w-full bg-orange-500 text-white font-bold py-3 rounded-full mt-5">
            Unlock Admin →
          </button>

          <Link href="/" className="inline-block mt-5 font-bold">← Home</Link>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#DFF3FF] via-[#BFE7FF] to-[#EAF7FF] text-[#0A2342]">
      <header className="bg-[#0A2342] text-white w-full px-4 md:px-6 py-4">
        <div className="w-full flex items-center justify-between gap-3 flex-wrap">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.webp" alt="Omorisco Logo" className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover bg-white" />
            <div>
              <b className="text-lg md:text-xl block leading-tight">
                OMORISCO <span className="text-orange-500">ADMIN</span>
              </b>
              <span className="text-xs text-blue-200">Haulage and Logistics at its Best</span>
            </div>
          </Link>
          <div className="flex gap-2">
            <button onClick={loadEnquiries} className="bg-white text-[#0A2342] font-bold px-4 py-2 rounded-full">Refresh</button>
            <button onClick={lock} className="bg-orange-500 text-white font-bold px-4 py-2 rounded-full">Lock Admin</button>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-5 py-8">
        <form onSubmit={createShipment} className="bg-white rounded-3xl shadow p-6 mt-2 mb-8">
          <h2 className="text-2xl font-black">Create <span className="text-orange-500">Shipment Tracking</span></h2>
          <p className="text-gray-600 mt-1">For clients who booked by phone or WhatsApp. Client will track with phone number.</p>
          <div className="grid md:grid-cols-2 gap-3 mt-5">
            <input value={shipName} onChange={(e) => setShipName(e.target.value)} placeholder="Client name" className="border border-gray-300 rounded-full px-5 py-3 text-black" />
            <input value={shipPhone} onChange={(e) => setShipPhone(e.target.value)} placeholder="Client phone e.g. 08078128005" className="border border-gray-300 rounded-full px-5 py-3 text-black" />
            <input value={shipPickup} onChange={(e) => setShipPickup(e.target.value)} placeholder="Pickup city e.g. Lagos" className="border border-gray-300 rounded-full px-5 py-3 text-black" />
            <input value={shipDelivery} onChange={(e) => setShipDelivery(e.target.value)} placeholder="Delivery city e.g. Abuja" className="border border-gray-300 rounded-full px-5 py-3 text-black" />
            <input value={shipCargo} onChange={(e) => setShipCargo(e.target.value)} placeholder="Cargo type e.g. General Goods" className="border border-gray-300 rounded-full px-5 py-3 text-black" />
            <select value={shipStatus} onChange={(e) => setShipStatus(e.target.value)} className="border border-gray-300 rounded-full px-5 py-3 text-black bg-white">
              <option value="new">new - Booking Received</option>
              <option value="contacted">contacted - Confirmed</option>
              <option value="in_transit">in_transit - In Transit</option>
              <option value="arriving">arriving - Arriving Soon</option>
              <option value="delivered">delivered - Delivered</option>
            </select>
          </div>
          <button disabled={creating} className="bg-orange-500 text-white font-bold px-6 py-3 rounded-full mt-5">{creating ? "Creating..." : "Create Shipment"}</button>
        </form>
        <h1 className="text-3xl font-black">Customer <span className="text-orange-500">Enquiries</span></h1>
        <p className="text-gray-700 mt-1">{loading ? "Loading..." : `${enquiries.length} enquiries found`}</p>

        <div className="space-y-4 mt-6">
          {enquiries.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl shadow p-6">
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black">{item.name}</h2>
                  <p className="text-gray-600">{item.phone}</p>
                </div>
                <span className="bg-sky-100 font-bold px-4 py-2 rounded-full h-fit">
                  {item.pickup_city} → {item.delivery_city}
                </span>
              </div>
              <p className="mt-4">
                <b>Cargo:</b> {item.cargo_type}<br />
                <b>Weight/Size:</b> {item.weight || "-"}<br />
                <b>Message:</b> {item.message || "-"}<br />
                <b>Status:</b> {item.status}<br />
                <b>Date:</b> {new Date(item.created_at).toLocaleString()}
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                <a
                  href={`https://wa.me/${item.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello ${item.name}, this is Omorisco Haulage. We received your quote request from ${item.pickup_city} to ${item.delivery_city}.`)}`}
                  target="_blank"
                  className="bg-green-500 text-white font-bold px-4 py-2 rounded-full"
                >
                  Reply on WhatsApp
                </a>
                {["new", "contacted", "in_transit", "arriving", "delivered"].map((status) => (
                  <button
                    key={status}
                    onClick={() => updateStatus(item.id, status)}
                    className={`font-bold px-4 py-2 rounded-full ${item.status === status ? "bg-orange-500 text-white" : "bg-gray-100 text-[#0A2342]"}`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {!loading && enquiries.length === 0 && (
            <div className="bg-white rounded-3xl shadow p-8 text-center">No enquiries yet.</div>
          )}
        </div>
      </section>
    </main>
  );
}
