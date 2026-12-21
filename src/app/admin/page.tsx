"use client";

import { useEffect, useState } from "react";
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

export default function AdminPage() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      alert("Could not load enquiries");
      console.log(error);
    } else {
      setItems(data || []);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function changeStatus(id: string, status: string) {
    await supabase.from("enquiries").update({ status }).eq("id", id);
    load();
  }

  return (
    <main className="min-h-screen bg-[#f4f6f9] text-[#0A2342] px-5 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-black">
              Omorisco <span className="text-orange-500">Admin</span>
            </h1>
            <p className="text-gray-600">All quote enquiries from the website</p>
          </div>
          <button
            onClick={load}
            className="bg-[#0A2342] text-white font-bold px-5 py-3 rounded-full"
          >
            Refresh
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-6 text-center">
          <div className="bg-white rounded-2xl p-5 shadow">
            <b className="text-3xl text-orange-500 block">{items.length}</b>
            Total Enquiries
          </div>
          <div className="bg-white rounded-2xl p-5 shadow">
            <b className="text-3xl text-orange-500 block">
              {items.filter((i) => i.status === "new").length}
            </b>
            New
          </div>
          <div className="bg-white rounded-2xl p-5 shadow">
            <b className="text-3xl text-orange-500 block">
              {items.filter((i) => i.status === "done").length}
            </b>
            Done
          </div>
        </div>

        {loading ? (
          <p className="mt-8">Loading...</p>
        ) : items.length === 0 ? (
          <p className="mt-8 bg-white rounded-2xl p-6 shadow">
            No enquiries yet.
          </p>
        ) : (
          <div className="space-y-4 mt-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow p-6">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h3 className="font-black text-xl">{item.name}</h3>
                    <p className="text-gray-600">{item.phone}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(item.created_at).toLocaleString()}
                    </p>
                  </div>
                  <span className="bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded-full h-fit">
                    {item.status}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-2 mt-4 text-gray-700">
                  <p><b>From:</b> {item.pickup_city}</p>
                  <p><b>To:</b> {item.delivery_city}</p>
                  <p><b>Cargo:</b> {item.cargo_type}</p>
                  <p><b>Weight:</b> {item.weight || "-"}</p>
                </div>

                {item.message && (
                  <p className="mt-3 bg-gray-50 rounded-xl p-3">{item.message}</p>
                )}

                <div className="flex flex-wrap gap-2 mt-4">
                  <a
                    href={`https://wa.me/${(item.phone || "").replace(/\D/g, "")}?text=${encodeURIComponent(
                      `Hello ${item.name}, this is Omorisco Haulage. We received your quote request from ${item.pickup_city} to ${item.delivery_city}.`
                    )}`}
                    target="_blank"
                    className="bg-green-500 text-white font-bold px-4 py-2 rounded-full"
                  >
                    Reply on WhatsApp
                  </a>
                  <button
                    onClick={() => changeStatus(item.id, "contacted")}
                    className="bg-[#0A2342] text-white font-bold px-4 py-2 rounded-full"
                  >
                    Mark Contacted
                  </button>
                  <button
                    onClick={() => changeStatus(item.id, "done")}
                    className="bg-orange-500 text-white font-bold px-4 py-2 rounded-full"
                  >
                    Mark Done
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}