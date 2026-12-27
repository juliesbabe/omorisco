import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Omorisco Haulage and Logistics",
  description: "Privacy Policy for Omorisco Haulage and Logistics website and mobile app.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#FFF7ED] text-[#0A2342] px-5 py-10">
      <section className="max-w-4xl mx-auto bg-white rounded-3xl shadow p-6 md:p-10">
        <Link href="/" className="inline-block bg-[#0A2342] text-white font-bold px-4 py-2 rounded-full">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-black mt-7">
          Privacy <span className="text-orange-500">Policy</span>
        </h1>
        <p className="text-gray-500 mt-2">Last updated: 27 December 2026</p>

        <div className="space-y-6 mt-8 leading-8 text-gray-700">
          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">1. Who We Are</h2>
            <p>
              Omorisco Haulage and Logistics Company Limited, RC: 7313262, is a logistics company based at
              23, Ayodele Diyan Street, off Ladipo Oluwole Avenue, Ikeja Industrial Estate, Ikeja, Lagos, Nigeria.
              This Privacy Policy explains how we collect, use and protect information when you use our website
              at www.omoriscologistics.com and our Omorisco mobile app.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">2. Information We Collect</h2>
            <p>When you request a quote, track a shipment, contact us or use our chatbot, we may collect:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Your name and phone number</li>
              <li>Your email address, if you provide it</li>
              <li>Pickup and delivery locations</li>
              <li>Details about your goods, weight, size and shipment</li>
              <li>Messages you send to us through forms, email or WhatsApp</li>
            </ul>
            <p className="mt-2">
              Our mobile app does not require you to create an account. The app mainly displays our website
              services and helps you contact us, request a quote and track shipments.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>To provide haulage, clearing, warehousing and delivery services</li>
              <li>To prepare quotations and confirm bookings</li>
              <li>To update you about pickup, movement and delivery of your goods</li>
              <li>To respond to enquiries and customer support requests</li>
              <li>To improve our website, app and logistics services</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">4. Sharing Your Information</h2>
            <p>
              We do not sell your personal information. We may share necessary shipment details with drivers,
              warehouse partners, clearing agents and delivery partners only for the purpose of completing
              your logistics service. We may also share information where required by law or government authority.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">5. WhatsApp and Email</h2>
            <p>
              When you tap WhatsApp or email buttons in our website or app, you will be directed to WhatsApp
              or your email app. Messages sent through those services are also subject to the privacy policies
              of WhatsApp, Meta, Google or your email provider.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">6. Data Security</h2>
            <p>
              We take reasonable steps to protect customer information from unauthorised access, loss or misuse.
              However, no internet transmission or electronic storage system is completely secure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">7. Your Rights</h2>
            <p>
              You may contact us to ask what personal information we hold about you, request correction of
              wrong information, or request deletion of your information where it is no longer needed for
              service, legal or accounting purposes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">8. Children</h2>
            <p>
              Our services are intended for adults and businesses. We do not knowingly collect personal
              information from children under 18 years.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The updated version will be published on
              this page with a new last updated date.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#0A2342]">10. Contact Us</h2>
            <p>
              Omorisco Haulage and Logistics Company Limited
              <br />
              23, Ayodele Diyan Street, off Ladipo Oluwole Avenue, Ikeja Industrial Estate, Ikeja, Lagos, Nigeria
              <br />
              WhatsApp: +234 904 048 8390
              <br />
              Email: info@omoriscologistics.com
              <br />
              Website: www.omoriscologistics.com
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}