import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { collections, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Fragrance Collections — The Oud Vault, Arabian Houses & More",
  description:
    "Explore the four worlds of Dubai Gallery Perfumery: The Oud Vault, Arabian Houses, Niche Icons and Designer Classics — all authentic, all below retail.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <div className="pt-12 sm:pt-16 pb-24">
      <header className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <p className="eyebrow mb-4">Curated worlds</p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium text-balance">
          The <span className="text-gold-gradient italic">Collections</span>
        </h1>
        <p className="mt-5 text-ivory-muted max-w-xl mx-auto leading-relaxed">
          Four doors into the vault — each one a different philosophy of scent,
          curated bottle by bottle since 2012.
        </p>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        {collections.map((col, i) => {
          const colProducts = products
            .filter((p) => p.collection === col.slug)
            .slice(0, 3);
          const reversed = i % 2 === 1;
          return (
            <Reveal key={col.slug}>
              <article
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  reversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <Link
                  href={`/shop?collection=${col.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden"
                >
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent" />
                  <div className="absolute inset-0 border border-transparent group-hover:border-gold/40 transition-colors duration-500 m-3 pointer-events-none" />
                </Link>

                {/* Copy */}
                <div>
                  <p className="eyebrow mb-4">{col.tagline}</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium mb-5">
                    {col.name}
                  </h2>
                  <p className="text-ivory-muted leading-relaxed mb-8 max-w-lg">
                    {col.description}
                  </p>

                  {/* Mini product strip */}
                  {colProducts.length > 0 && (
                    <div className="flex gap-3 mb-8">
                      {colProducts.map((p) => (
                        <Link
                          key={p.id}
                          href={`/product/${p.slug}`}
                          className="group/mini relative h-24 w-20 overflow-hidden bg-night-raised"
                          aria-label={`${p.brand} ${p.name}`}
                        >
                          <Image
                            src={p.image}
                            alt=""
                            fill
                            sizes="80px"
                            className="object-cover transition-transform duration-500 group-hover/mini:scale-110"
                          />
                        </Link>
                      ))}
                    </div>
                  )}

                  <Link
                    href={`/shop?collection=${col.slug}`}
                    className="inline-flex items-center gap-2.5 text-[12px] tracking-[0.26em] uppercase text-gold hover:text-gold-bright transition-colors group"
                  >
                    Explore the collection
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
