"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Gem,
  Minus,
  Plus,
  RefreshCcw,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { discountPct, formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [sizeIndex, setSizeIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<"story" | "notes" | "details">("notes");

  const size = product.sizes[sizeIndex];
  const images = [product.image, product.hoverImage];
  const inStock = product.stock > 0;

  const handleAdd = () => {
    addItem(product, size.ml, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-24">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-sand">
          <li>
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
          </li>
          <ChevronRight size={11} aria-hidden />
          <li>
            <Link href="/shop" className="hover:text-gold transition-colors">
              Shop
            </Link>
          </li>
          <ChevronRight size={11} aria-hidden />
          <li>
            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-gold transition-colors"
            >
              {product.category}
            </Link>
          </li>
          <ChevronRight size={11} aria-hidden />
          <li aria-current="page" className="text-ivory-muted">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Gallery */}
        <div className="lg:sticky lg:top-32 self-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative aspect-[4/5] overflow-hidden bg-night-raised"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={images[activeImage]}
                  alt={`${product.brand} ${product.name} — view ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            {product.badge && (
              <span className="absolute top-4 left-4 z-10 bg-night/80 backdrop-blur-sm border border-gold/40 text-gold-bright text-[10px] font-semibold tracking-[0.24em] uppercase px-3.5 py-2">
                {product.badge}
              </span>
            )}
          </motion.div>
          {/* Thumbs */}
          <div className="flex gap-3 mt-4">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                className={`relative h-24 w-20 overflow-hidden transition-all duration-300 cursor-pointer ${
                  activeImage === i
                    ? "ring-1 ring-gold opacity-100"
                    : "opacity-50 hover:opacity-80"
                }`}
              >
                <Image src={img} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div>
            <p className="text-[11px] tracking-[0.34em] uppercase text-gold mb-3">
              {product.brand}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5" aria-label={`Rated ${product.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.round(product.rating)
                        ? "fill-gold text-gold"
                        : "text-sand/40"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-ivory-muted tabular-nums">
                {product.rating.toFixed(1)} · {product.reviewCount} reviews
              </span>
            </div>

            <p className="text-ivory-muted leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Meta chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              {[product.concentration, product.category, product.gender].map(
                (chip) => (
                  <span
                    key={chip}
                    className="border border-line-soft px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase text-ivory-muted"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>

            {/* Size selection */}
            <fieldset className="mb-7">
              <legend className="label-lux">Size</legend>
              <div className="flex gap-3">
                {product.sizes.map((s, i) => (
                  <button
                    key={s.ml}
                    onClick={() => setSizeIndex(i)}
                    aria-pressed={sizeIndex === i}
                    className={`flex flex-col items-center px-6 py-3.5 border transition-all duration-300 cursor-pointer ${
                      sizeIndex === i
                        ? "border-gold bg-gold/10 text-gold-bright"
                        : "border-line-soft text-ivory-muted hover:border-gold/50"
                    }`}
                  >
                    <span className="text-sm font-medium tabular-nums">
                      {s.ml} ml
                    </span>
                    <span className="text-xs mt-0.5 tabular-nums">
                      {formatPrice(s.price)}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Price + qty + CTA */}
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="label-lux !mb-1">Price</p>
                <div className="flex items-baseline gap-3">
                  <p className="font-display text-3xl tabular-nums">
                    {formatPrice(size.price * qty)}
                  </p>
                  {size.compareAt && size.compareAt > size.price && (
                    <>
                      <span className="text-sand line-through text-sm tabular-nums">
                        {formatPrice(size.compareAt * qty)}
                      </span>
                      <span className="bg-gold/15 border border-gold/40 text-gold-bright text-[10px] font-bold tracking-[0.14em] uppercase px-2 py-1">
                        Save {discountPct(size.price, size.compareAt)}%
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div>
                <p className="label-lux !mb-1 text-right">Quantity</p>
                <div className="flex items-center border border-line-soft">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    disabled={qty <= 1}
                    className="p-3 text-ivory-muted hover:text-gold transition-colors cursor-pointer disabled:opacity-30"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-10 text-center tabular-nums">{qty}</span>
                  <button
                    onClick={() => setQty(Math.min(10, qty + 1))}
                    className="p-3 text-ivory-muted hover:text-gold transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={handleAdd}
              disabled={!inStock}
              className="btn-gold w-full !py-5 relative overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="added"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-2.5"
                  >
                    <Check size={16} /> Added to Bag
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-2.5"
                  >
                    <ShoppingBag size={16} />
                    {inStock ? "Add to Bag" : "Out of Stock"}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {product.stock <= 5 && product.stock > 0 && (
              <p className="mt-3 text-xs text-red-500 tracking-wide text-center">
                Only {product.stock} left in stock
              </p>
            )}

            {/* Assurances */}
            <div className="grid grid-cols-3 gap-3 mt-8 pb-8 border-b border-line-soft">
              {[
                { icon: Truck, label: "Free U.S. shipping over $100" },
                { icon: Gem, label: "100% authentic, batch-verified" },
                { icon: RefreshCcw, label: "30-day returns" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2.5 text-center">
                  <Icon size={18} strokeWidth={1.25} className="text-gold" />
                  <span className="text-[11px] text-sand leading-snug">{label}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="mt-8">
              <div className="flex gap-8 border-b border-line-soft" role="tablist">
                {(
                  [
                    ["notes", "Notes"],
                    ["story", "The Story"],
                    ["details", "Details"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={tab === key}
                    onClick={() => setTab(key)}
                    className={`relative pb-4 text-[12px] tracking-[0.22em] uppercase transition-colors cursor-pointer ${
                      tab === key ? "text-gold" : "text-sand hover:text-ivory"
                    }`}
                  >
                    {label}
                    {tab === key && (
                      <motion.span
                        layoutId="tab-underline"
                        className="absolute bottom-0 left-0 right-0 h-px bg-gold"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="pt-7 min-h-[180px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                  >
                    {tab === "notes" && (
                      <div className="space-y-6">
                        {(
                          [
                            ["Top", product.notes.top, "The first impression"],
                            ["Heart", product.notes.heart, "The soul of the scent"],
                            ["Base", product.notes.base, "The lasting memory"],
                          ] as const
                        ).map(([tier, notes, hint]) => (
                          <div key={tier} className="flex gap-6">
                            <div className="w-16 shrink-0">
                              <p className="text-[11px] tracking-[0.2em] uppercase text-gold">
                                {tier}
                              </p>
                              <p className="text-[10px] text-sand mt-0.5">{hint}</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {notes.map((n) => (
                                <span
                                  key={n}
                                  className="border border-line px-3 py-1.5 text-xs text-ivory-muted"
                                >
                                  {n}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {tab === "story" && (
                      <p className="text-ivory-muted leading-[1.9] italic font-display text-lg">
                        {product.story}
                      </p>
                    )}
                    {tab === "details" && (
                      <dl className="space-y-3.5 text-sm">
                        {[
                          ["House", product.brand],
                          ["Concentration", product.concentration],
                          ["Fragrance family", product.category],
                          ["Designed for", product.gender],
                          [
                            "Sizes",
                            product.sizes.map((s) => `${s.ml} ml`).join(" · "),
                          ],
                          ["Availability", inStock ? `In stock (${product.stock})` : "Out of stock"],
                        ].map(([dt, dd]) => (
                          <div
                            key={dt}
                            className="flex justify-between border-b border-line-soft pb-3"
                          >
                            <dt className="text-sand">{dt}</dt>
                            <dd className="text-ivory-muted text-right">{dd}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
