import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Webmail | Omorisco Haulage and Logistics",
  description: "Staff webmail login for Omorisco Haulage and Logistics.",
};

export default function WebmailPage() {
  return (
    <main className="min-h-screen bg-[#FFF7ED] flex items-center justify-center px-5 py-10">
      <section className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-xl">
        <div className="bg-[#0A2342] px-8 py-8 text-center">
          <Image
            src="/logo.webp"
            alt="Omorisco Haulage and Logistics"
            width={110}
            height={110}
            className="mx-auto rounded-2xl bg-white p-2"
            priority
          />
          <h1 className="mt-5 text-3xl font-black text-white">Omorisco Webmail</h1>
          <p className="mt-2 font-bold text-orange-300">
            Haulage and Logistics at its Best
          </p>
        </div>

        <div className="h-1.5 bg-gradient-to-r from-orange-500 via-green-600 to-blue-600" />

        <div className="px-8 py-8 text-center">
          <p className="text-gray-600">
            Staff email login for
          </p>
          <p className="mt-1 break-all text-lg font-extrabold text-[#0A2342]">
            info@omoriscologistics.com
          </p>

          <a
            href="https://mail.zoho.com"
            className="mt-7 block rounded-full bg-orange-600 px-6 py-4 text-lg font-extrabold text-white transition hover:bg-orange-700"
          >
            Open Inbox
          </a>

          <a
            href="https://wa.me/2349040488390?text=Hello%20Omorisco%2C%20I%20need%20help%20with%20webmail%20login."
            className="mt-3 block rounded-full bg-green-600 px-6 py-4 text-lg font-extrabold text-white transition hover:bg-green-700"
          >
            Need Help? WhatsApp Us
          </a>

          <Link
            href="/"
            className="mt-6 inline-block font-bold text-[#0A2342] underline"
          >
            Back to Website
          </Link>

          <p className="mt-6 text-sm leading-6 text-gray-500">
            23, Ayodele Diyan Street, off Ladipo Oluwole Avenue,
            Ikeja Industrial Estate, Lagos
            <br />
            Mon to Sat, 8am to 6pm
          </p>
        </div>
      </section>
    </main>
  );
}