"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import type { CollectionInfo } from "@/lib/types";

export default function CollectionsShowcase({
  collections,
}: {
  collections: CollectionInfo[];
}) {
  return (
    <section
      className="relative py-24 sm:py-32 bg-night-soft border-y border-line-soft"
      aria-labelledby="collections-heading"
    >
      <div className="glow-gold w-[600px] h-[600px] top-1/3 -right-64" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow mb-4">Four worlds of scent</p>
            <h2
              id="collections-heading"
              className="font-display text-4xl sm:text-5xl font-medium text-balance"
            >
              The <span className="text-gold-gradient italic">Collections</span>
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-[13px] tracking-[0.24em] uppercase text-gold hover:text-gold-bright transition-colors shrink-0"
          >
            All collections <ArrowUpRight size={15} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {collections.map((col, i) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={i === 0 || i === 3 ? "md:translate-y-8" : ""}
            >
              <Link
                href={`/shop?collection=${col.slug}`}
                className="group relative block aspect-[16/11] overflow-hidden"
              >
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                />
                {/* Fixed dark scrim — legible light text in both themes */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-opacity duration-500" />
                <div className="absolute inset-0 border border-transparent group-hover:border-[#e3c07f]/50 transition-colors duration-500 m-3 pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 photo-dark">
                  <p className="text-[10px] tracking-[0.34em] uppercase text-[#e3c07f] mb-2.5">
                    {col.tagline}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium mb-3 text-[#f4efe6] group-hover:text-[#e3c07f] transition-colors duration-300">
                    {col.name}
                  </h3>
                  <p className="text-sm text-[#cfc8ba] leading-relaxed line-clamp-2 max-w-md mb-4">
                    {col.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-[#f4efe6] group-hover:text-[#e3c07f] transition-colors">
                    Discover
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
