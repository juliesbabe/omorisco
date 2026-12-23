import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import ChatBot from "@/components/ChatBot";

const siteUrl = "https://www.omoriscologistics.com";
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Omorisco Haulage and Logistics | Haulage in Nigeria",
    template: "%s | Omorisco Haulage",
  },
  description:
    "Omorisco Haulage and Logistics Company Limited offers road haulage, sea freight and clearing, air freight, warehousing, relocation and interstate delivery across Nigeria. Based in Lagos, ships nationwide.",
  keywords: [
    "haulage Nigeria",
    "logistics Nigeria",
    "container haulage Lagos",
    "trucking Nigeria",
    "clearing and forwarding Lagos",
    "sea freight Nigeria",
    "air freight Nigeria",
    "warehousing Lagos",
    "relocation Nigeria",
    "interstate delivery Nigeria",
    "Omorisco Haulage",
  ],
  authors: [{ name: "Omorisco Haulage and Logistics Company Limited" }],
  creator: "Omorisco Haulage",
  publisher: "Omorisco Haulage",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Omorisco Haulage",
    title: "Omorisco Haulage and Logistics | Haulage in Nigeria",
    description:
      "Road, sea and air freight, clearing, warehousing and relocation across Nigeria. Based in Lagos, ships nationwide.",
    images: [
      {
        url: "/logo.webp",
        width: 800,
        height: 800,
        alt: "Omorisco Haulage Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omorisco Haulage and Logistics",
    description:
      "Haulage and logistics at its best. Lagos based, ships nationwide.",
    images: ["/logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: googleVerification
    ? {
        google: googleVerification,
      }
    : undefined,
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Omorisco Haulage and Logistics Company Limited",
  slogan: "Haulage and Logistics at its Best",
  url: siteUrl,
  logo: `${siteUrl}/logo.webp`,
  image: `${siteUrl}/logo.webp`,
  telephone: "+2349040488390",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  areaServed: {
    "@type": "Country",
    name: "Nigeria",
  },
  openingHours: "Mo-Sa 08:00-18:00",
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Road Haulage" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sea Freight and Clearing" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Air Freight" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Warehousing and Distribution" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Relocation and Interstate Delivery" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Logistics" } },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema),
          }}
        />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}

        {children}
        <ChatBot />
      </body>
    </html>
  );
}