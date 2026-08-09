import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Dubai Gallery Perfumery — Authentic Designer & Niche Fragrances | Houston, TX",
    template: "%s | Dubai Gallery Perfumery",
  },
  description:
    "Houston's destination for 100% authentic designer, niche and Arabian fragrances at up to 40% below retail — Creed, MFK, Tom Ford, Lattafa, Armaf and more. Free U.S. shipping over $100.",
  keywords: [
    "perfume Houston",
    "fragrance store Houston",
    "niche fragrance Houston",
    "discount authentic perfume",
    "arabian perfume USA",
    "Creed Aventus discount",
    "Baccarat Rouge 540 sale",
    "Lattafa Khamrah",
    "oud perfume Houston",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Dubai Gallery Perfumery",
    title:
      "Dubai Gallery Perfumery — Authentic Designer & Niche Fragrances | Houston, TX",
    description:
      "100% authentic designer, niche and Arabian fragrances at up to 40% below retail. Free U.S. shipping over $100, shipped from Houston.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Dubai Gallery Perfumery — authentic luxury fragrances in Houston",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dubai Gallery Perfumery — Houston, TX",
    description:
      "100% authentic designer, niche and Arabian fragrances at up to 40% below retail.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Dubai Gallery Perfumery",
  description:
    "Houston retailer of 100% authentic designer, niche and Arabian fragrances at below-retail prices.",
  url: SITE_URL,
  telephone: "+1-713-555-0199",
  email: "hello@dubaigalleryhouston.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5085 Westheimer Rd, Suite 2400",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77056",
    addressCountry: "US",
  },
  openingHours: "Mo-Sa 10:00-21:00 Su 11:00-19:00",
  priceRange: "$32 - $585",
  currenciesAccepted: "USD",
  image:
    "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1200&q=80",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var q=new URLSearchParams(location.search).get('theme');if(q==='dark'||q==='light')localStorage.setItem('dg-theme',q);if(localStorage.getItem('dg-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 focus:bg-gold focus:text-night focus:px-4 focus:py-2"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
