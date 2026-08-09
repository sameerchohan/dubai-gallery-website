"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { discountPct, formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addItem } = useCart();
  const firstSize = product.sizes[0];
  const fromPrice = firstSize.price;
  const pct = discountPct(firstSize.price, firstSize.compareAt);

  return (
    <motion.article
      className="group relative"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <Link
        href={`/product/${product.slug}`}
        className="block"
        aria-label={`${product.brand} ${product.name}`}
      >
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-night-raised">
          <Image
            src={product.image}
            alt={`${product.brand} ${product.name} — ${product.category} fragrance`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-0"
          />
          <Image
            src={product.hoverImage}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover opacity-0 scale-110 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100"
          />
          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
            {pct !== null && pct >= 10 && (
              <span className="bg-gold text-[#14110a] text-[9px] font-bold tracking-[0.18em] uppercase px-3 py-1.5">
                Save {pct}%
              </span>
            )}
            {product.badge && (
              <span className="bg-night/85 backdrop-blur-sm border border-gold/40 text-gold-bright text-[9px] font-semibold tracking-[0.24em] uppercase px-3 py-1.5">
                {product.badge}
              </span>
            )}
          </div>
          {product.stock <= 5 && product.stock > 0 && (
            <span className="absolute top-3 right-3 z-10 bg-red-950/80 backdrop-blur-sm border border-red-500/40 text-red-300 text-[9px] font-semibold tracking-[0.2em] uppercase px-3 py-1.5">
              Low stock
            </span>
          )}

          {/* Quick add */}
          <motion.button
            variants={{
              rest: { y: 56, opacity: 0 },
              hover: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => {
              e.preventDefault();
              addItem(product, product.sizes[0].ml);
            }}
            className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center gap-2.5 bg-gold text-night text-[11px] font-semibold tracking-[0.24em] uppercase py-4 hover:bg-gold-bright transition-colors cursor-pointer"
            aria-label={`Add ${product.name} to bag`}
          >
            <ShoppingBag size={14} strokeWidth={2} />
            Add to Bag
          </motion.button>
        </div>

        {/* Info */}
        <div className="pt-4 pb-2 text-center">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-1.5">
            {product.brand}
          </p>
          <h3 className="font-display text-lg leading-snug group-hover:text-gold-bright transition-colors duration-300">
            {product.name}
          </h3>
          <div className="flex items-center justify-center gap-1.5 mt-1.5">
            <Star size={11} className="fill-gold text-gold" />
            <span className="text-xs text-ivory-muted tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-xs text-sand">
              ({product.reviewCount})
            </span>
          </div>
          <p className="mt-2 text-sm text-ivory tabular-nums">
            {product.sizes.length > 1 ? "From " : ""}
            <span className="font-semibold">{formatPrice(fromPrice)}</span>
            {firstSize.compareAt && firstSize.compareAt > fromPrice && (
              <span className="ml-2 text-sand line-through text-xs">
                {formatPrice(firstSize.compareAt)}
              </span>
            )}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
