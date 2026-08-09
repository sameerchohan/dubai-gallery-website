"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

const FREE_SHIPPING = 100;
const SHIPPING_FEE = 10;

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-24 min-h-[70svh]">
      <header className="mb-12 text-center">
        <p className="eyebrow mb-3">Your selection</p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium">
          Shopping <span className="text-gold-gradient italic">Bag</span>
        </h1>
      </header>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-7 py-20 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-line">
            <ShoppingBag size={32} className="text-sand" strokeWidth={1} />
          </div>
          <div>
            <p className="font-display text-2xl mb-2">Your bag is empty</p>
            <p className="text-ivory-muted">
              Over 500 authentic fragrances are waiting. One of them is yours.
            </p>
          </div>
          <Link href="/shop" className="btn-gold">
            Explore Fragrances
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          {/* Items */}
          <div>
            <div className="hidden sm:grid grid-cols-[1fr_120px_120px_40px] gap-4 pb-4 border-b border-line text-[11px] tracking-[0.22em] uppercase text-sand">
              <span>Item</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
              <span />
            </div>
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={`${item.productId}-${item.ml}`}
                  layout
                  exit={{ opacity: 0, x: 60 }}
                  className="grid grid-cols-[80px_1fr_auto] sm:grid-cols-[1fr_120px_120px_40px] gap-4 items-center py-6 border-b border-line-soft"
                >
                  <div className="flex gap-5 items-center col-span-2 sm:col-span-1">
                    <Link
                      href={`/product/${item.slug}`}
                      className="relative h-28 w-22 min-w-[88px] overflow-hidden bg-night-raised"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="88px"
                        className="object-cover"
                      />
                    </Link>
                    <div>
                      <p className="text-[10px] tracking-[0.24em] uppercase text-gold mb-1">
                        {item.brand}
                      </p>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-display text-lg hover:text-gold transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-sand mt-1">
                        {item.ml} ml · {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="flex items-center border border-line-soft">
                      <button
                        onClick={() => updateQty(item.productId, item.ml, item.qty - 1)}
                        disabled={item.qty <= 1}
                        className="p-2.5 text-ivory-muted hover:text-gold transition-colors cursor-pointer disabled:opacity-30"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-9 text-center text-sm tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.productId, item.ml, item.qty + 1)}
                        className="p-2.5 text-ivory-muted hover:text-gold transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>

                  <p className="text-right font-medium tabular-nums">
                    {formatPrice(item.price * item.qty)}
                  </p>

                  <button
                    onClick={() => removeItem(item.productId, item.ml)}
                    className="justify-self-end p-2 text-sand hover:text-red-400 transition-colors cursor-pointer col-start-3 sm:col-start-4"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={16} strokeWidth={1.5} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 mt-8 text-[12px] tracking-[0.22em] uppercase text-gold hover:text-gold-bright transition-colors"
            >
              ← Continue shopping
            </Link>
          </div>

          {/* Summary */}
          <aside className="glass-card p-8 self-start lg:sticky lg:top-32">
            <h2 className="font-display text-xl mb-7">Order Summary</h2>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ivory-muted">Subtotal</dt>
                <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ivory-muted">Shipping</dt>
                <dd className="tabular-nums">
                  {shipping === 0 ? (
                    <span className="text-gold">Free</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ivory-muted">Samples</dt>
                <dd className="text-gold">2 included</dd>
              </div>
              <div className="gold-rule my-2" />
              <div className="flex justify-between items-baseline">
                <dt className="text-ivory-muted">Total</dt>
                <dd className="font-display text-2xl tabular-nums">
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>
            <Link
              href="/checkout"
              className="btn-gold w-full mt-8 !py-4.5 flex items-center justify-center"
            >
              Proceed to Checkout <ArrowRight size={15} />
            </Link>
            <p className="mt-4 text-[11px] text-sand text-center leading-relaxed">
              Secure Stripe checkout · Visa, Mastercard, Amex &amp; Apple Pay
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
