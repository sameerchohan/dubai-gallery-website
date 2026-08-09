"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import type { Product } from "@/lib/types";

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="featured-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <p className="eyebrow mb-4">What Houston is wearing</p>
          <h2
            id="featured-heading"
            className="font-display text-4xl sm:text-5xl font-medium text-balance"
          >
            Best <span className="text-gold-gradient italic">Sellers</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
          {products.slice(0, 8).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: (i % 4) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ProductCard product={product} priority={i < 4} />
            </motion.div>
          ))}
        </div>

        <Reveal className="mt-14 text-center" delay={0.1}>
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 text-[13px] tracking-[0.24em] uppercase text-gold hover:text-gold-bright transition-colors group"
          >
            View the entire collection
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
