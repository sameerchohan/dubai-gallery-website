import type { Metadata } from "next";
import ShopClient from "@/components/shop/ShopClient";

export const metadata: Metadata = {
  title: "Shop All Fragrances — Designer, Niche & Arabian Perfume on Sale",
  description:
    "Browse authentic designer, niche and Arabian fragrances at below-retail prices: Creed, MFK, Tom Ford, Chanel, Lattafa, Armaf and more. Free U.S. shipping over $100.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; collection?: string; house?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="pt-12 sm:pt-16">
      <header className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="eyebrow mb-4">The Vault</p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium text-balance">
          All <span className="text-gold-gradient italic">Fragrances</span>
        </h1>
        <p className="mt-5 text-ivory-muted max-w-xl mx-auto leading-relaxed">
          Every bottle 100% authentic and priced below retail — from $34
          Arabian gems to collector flacons. Filter by family, brand or note, or
          simply follow your nose.
        </p>
      </header>
      <ShopClient
        initialCategory={params.category}
        initialCollection={params.collection}
        initialHouse={params.house}
      />
    </div>
  );
}
