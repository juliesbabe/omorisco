"use client";

import { useState } from "react";
import Link from "next/link";

const WA_NUMBER = "2349040488390";
const CHAT_NAME = "Whats" + "App";

type Message = {
  from: "bot" | "user";
  text: string;
};

const quickQuestions = [
  "How much is Lagos to Abuja?",
  "What services do you offer?",
  "How do I track my shipment?",
  "Do you clear containers?",
  "I want a quote",
];

function botReply(input: string): string {
  const text = input.toLowerCase();

  if (
    text.includes("price") ||
    text.includes("how much") ||
    text.includes("cost") ||
    text.includes("lagos to abuja") ||
    text.includes("quote")
  ) {
    return "Price depends on distance, weight, cargo type and truck size. For exact price, fill the Quote form on Home page or chat us directly. Tell us pickup city, delivery city and what you want to move.";
  }

  if (
    text.includes("service") ||
    text.includes("offer") ||
    text.includes("what do you do")
  ) {
    return "We offer Road Haulage, Sea Freight and Clearing, Air Freight, Warehousing and Distribution, Relocation and Interstate Delivery, and Corporate Logistics. Click Services to open each service full page.";
  }

  if (text.includes("track") || text.includes("where is my")) {
    return "You can track on our Track page. Enter the phone number you used for your quote, or your tracking code. For test, try OMR-12345.";
  }

  if (
    text.includes("container") ||
    text.includes("clear") ||
    text.includes("port") ||
    text.includes("apapa") ||
    text.includes("tin can") ||
    text.includes("lekki")
  ) {
    return "Yes, we help with sea freight and clearing support from Apapa, Tin Can and Lekki ports, then haulage to warehouse or final destination anywhere in Nigeria.";
  }

  if (
    text.includes("relocat") ||
    text.includes("house") ||
    text.includes("office") ||
    text.includes("furniture")
  ) {
    return "Yes, we do house and office relocation and interstate delivery. We move furniture and personal goods carefully to any state. Request a quote with your pickup and delivery city.";
  }

  if (
    text.includes("warehouse") ||
    text.includes("storage") ||
    text.includes("store")
  ) {
    return "Yes, we offer warehousing and distribution: safe storage, sorting, packaging and delivery to customers or branches nationwide.";
  }

  if (text.includes("air") || text.includes("urgent") || text.includes("fast")) {
    return "For urgent goods, we offer Air Freight with airport pickup and door delivery. It is good for electronics and valuable goods.";
  }

  if (
    text.includes("where") ||
    text.includes("location") ||
    text.includes("address") ||
    text.includes("lagos")
  ) {
    return "We are based in Lagos, Nigeria, and we ship nationwide to all 36 states and FCT.";
  }

  if (
    text.includes("phone") ||
    text.includes("contact") ||
    text.includes("call") ||
    text.includes("chat")
  ) {
    return "You can chat us on +234 904 048 8390. We reply Mon to Sat, 8am to 6pm.";
  }

  if (text.includes("hello") || text.includes("hi") || text.includes("good")) {
    return "Hello, welcome to Omorisco Haulage. Ask me about price, services, container clearing, relocation or tracking.";
  }

  if (text.includes("thank")) {
    return "You are welcome. If you are ready, click Get a Quote or chat us directly and we will help you fast.";
  }

  return "I understand. For that one, our team on chat will answer you better. You can also ask me about price, services, tracking, container clearing or relocation.";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bot",
      text: "Hello, welcome to Omorisco Haulage 🚚 Ask me about price, services, tracking or container clearing.",
    },
  ]);

  function send(textValue?: string) {
    const value = (textValue || input).trim();
    if (!value) return;
    setMessages((old) => [
      ...old,
      { from: "user", text: value },
      { from: "bot", text: botReply(value) },
    ]);
    setInput("");
  }

  return (
    <>
      {open && (
        <div
          style={{
            position: "fixed",
            left: "16px",
            bottom: "96px",
            width: "min(320px, calc(100vw - 32px))",
            maxWidth: "320px",
            zIndex: 50,
          }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden border"
        >
          <div className="bg-[#0A2342] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/logo.webp"
                alt="Omorisco"
                className="w-12 h-12 rounded-2xl object-cover bg-white"
              />
              <div>
                <b className="block leading-tight">Omorisco Assistant</b>
                <span className="text-xs text-blue-200">
                  Online • Replies instantly
                </span>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="bg-white text-[#0A2342] font-black w-9 h-9 rounded-full shrink-0"
            >
              ×
            </button>
          </div>

          <div
            style={{ height: "210px" }}
            className="overflow-y-auto p-4 space-y-3 bg-[#EAF7FF]"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{ maxWidth: "85%", wordBreak: "break-word" }}
                className={`rounded-2xl px-4 py-3 text-sm ${
                  m.from === "user"
                    ? "ml-auto bg-orange-500 text-white"
                    : "mr-auto bg-white text-[#0A2342] shadow"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="p-3 bg-white">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="shrink-0 bg-sky-100 text-[#0A2342] text-xs font-bold px-3 py-2 rounded-full"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 my-2 text-center text-xs font-bold">
              <Link
                href="/#quote"
                onClick={() => setOpen(false)}
                className="bg-orange-500 text-white py-2 rounded-full"
              >
                Get Quote
              </Link>
              <Link
                href="/track"
                onClick={() => setOpen(false)}
                className="bg-[#0A2342] text-white py-2 rounded-full"
              >
                Track
              </Link>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                  "Hello Omorisco, I need help with haulage."
                )}`}
                target="_blank"
                className="bg-green-500 text-white py-2 rounded-full"
              >
                {CHAT_NAME}
              </a>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 min-w-0 border border-gray-300 rounded-full px-4 py-2 text-black text-sm"
              />
              <button className="bg-[#0A2342] text-white font-bold px-4 rounded-full shrink-0">
                Send
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        style={{ position: "fixed", left: "20px", bottom: "20px", zIndex: 50 }}
        className="bg-[#0A2342] text-white font-bold px-5 py-3 rounded-full shadow-lg border-2 border-orange-500"
      >
        {open ? "Close Chat ×" : "💬 Ask Omorisco"}
      </button>
    </>
  );
}
