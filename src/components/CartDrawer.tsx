"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, subtotal } =
    useCart();
  const pathname = usePathname();

  useEffect(() => {
    closeCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  const freeShippingThreshold = 100;
  const progress = Math.min(subtotal / freeShippingThreshold, 1);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-night-soft border-l border-line flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            role="dialog"
            aria-label="Shopping bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-line">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-gold" strokeWidth={1.5} />
                <h2 className="font-display text-lg tracking-wide">
                  Your Bag
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-ivory-muted hover:text-gold transition-colors cursor-pointer"
                aria-label="Close bag"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-6 px-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-line">
                  <ShoppingBag size={28} className="text-sand" strokeWidth={1} />
                </div>
                <div>
                  <p className="font-display text-xl mb-2">Your bag is empty</p>
                  <p className="text-sm text-ivory-muted">
                    Discover a fragrance worthy of you.
                  </p>
                </div>
                <Link href="/shop" onClick={closeCart} className="btn-gold">
                  Explore Fragrances
                </Link>
              </div>
            ) : (
              <>
                {/* Free shipping meter */}
                <div className="px-6 py-4 border-b border-line-soft">
                  {progress >= 1 ? (
                    <p className="text-xs text-gold-bright tracking-wide">
                      ✦ You&apos;ve unlocked free U.S. shipping
                    </p>
                  ) : (
                    <p className="text-xs text-ivory-muted tracking-wide">
                      {formatPrice(freeShippingThreshold - subtotal)} away from
                      free U.S. shipping
                    </p>
                  )}
                  <div className="mt-2.5 h-[3px] bg-night-raised overflow-hidden rounded-full">
                    <motion.div
                      className="h-full bg-gradient-to-r from-gold-deep to-gold-bright"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress * 100}%` }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.productId}-${item.ml}`}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-4"
                      >
                        <Link
                          href={`/product/${item.slug}`}
                          className="relative h-24 w-20 shrink-0 overflow-hidden bg-night-raised"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] tracking-[0.22em] uppercase text-gold mb-0.5">
                            {item.brand}
                          </p>
                          <Link
                            href={`/product/${item.slug}`}
                            className="font-display text-[15px] hover:text-gold transition-colors line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-sand mt-0.5">{item.ml} ml</p>
                          <div className="flex items-center justify-between mt-2.5">
                            <div className="flex items-center border border-line-soft">
                              <button
                                onClick={() =>
                                  updateQty(item.productId, item.ml, item.qty - 1)
                                }
                                className="p-1.5 text-ivory-muted hover:text-gold transition-colors cursor-pointer disabled:opacity-30"
                                disabled={item.qty <= 1}
                                aria-label="Decrease quantity"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-8 text-center text-sm tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                onClick={() =>
                                  updateQty(item.productId, item.ml, item.qty + 1)
                                }
                                className="p-1.5 text-ivory-muted hover:text-gold transition-colors cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <p className="text-sm font-medium tabular-nums">
                              {formatPrice(item.price * item.qty)}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId, item.ml)}
                          className="self-start p-1.5 text-sand hover:text-red-400 transition-colors cursor-pointer"
                          aria-label={`Remove ${item.name} from bag`}
                        >
                          <Trash2 size={14} strokeWidth={1.5} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="border-t border-line px-6 py-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-ivory-muted tracking-wide">
                      Subtotal
                    </span>
                    <span className="font-display text-xl tabular-nums">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <p className="text-[11px] text-sand">
                    Taxes and shipping calculated at checkout. Two free samples
                    included with every order.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/cart"
                      onClick={closeCart}
                      className="btn-outline !py-3.5 text-center"
                    >
                      View Bag
                    </Link>
                    <Link
                      href="/checkout"
                      onClick={closeCart}
                      className="btn-gold !py-3.5 text-center"
                    >
                      Checkout
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
