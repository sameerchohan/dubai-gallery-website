"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Package, Sparkles } from "lucide-react";
import { formatPrice } from "@/lib/format";

interface LastOrder {
  orderNumber: string;
  total: number;
  email: string;
  name: string;
  items: {
    name: string;
    brand: string;
    ml: number;
    qty: number;
    price: number;
    image: string;
  }[];
}

export default function CheckoutSuccessPage() {
  const [order, setOrder] = useState<LastOrder | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("dg-last-order");
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      // no stored order
    }
    setLoaded(true);
  }, []);

  if (loaded && !order) {
    return (
      <div className="min-h-[60svh] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <p className="font-display text-3xl">No recent order found</p>
        <Link href="/shop" className="btn-gold">
          Explore Fragrances
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 pt-16 pb-24 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 14, stiffness: 200, delay: 0.15 }}
        className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gold/12 border border-gold"
      >
        <Check size={40} className="text-gold" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="eyebrow mb-4">Order confirmed</p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium mb-5">
          Thank you, <span className="text-gold-gradient italic">{order?.name.split(" ")[0] ?? "friend"}</span>
        </h1>
        <p className="text-ivory-muted leading-relaxed max-w-md mx-auto">
          Your order{" "}
          <span className="text-gold font-medium tabular-nums">
            {order?.orderNumber}
          </span>{" "}
          has been received. A confirmation is on its way to{" "}
          <span className="text-ivory">{order?.email}</span>.
        </p>
      </motion.div>

      {order && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card p-7 mt-10 text-left"
        >
          <div className="flex items-center gap-3 mb-6">
            <Package size={18} className="text-gold" strokeWidth={1.5} />
            <h2 className="font-display text-lg">Your Order</h2>
          </div>
          <ul className="space-y-4 mb-6">
            {order.items.map((item, i) => (
              <li key={i} className="flex items-center gap-4">
                <div className="relative h-16 w-13 min-w-[52px] overflow-hidden bg-night-raised">
                  <Image src={item.image} alt={item.name} fill sizes="52px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-[9px] tracking-[0.2em] uppercase text-gold">
                    {item.brand}
                  </p>
                  <p className="text-sm">{item.name}</p>
                  <p className="text-xs text-sand">
                    {item.ml} ml × {item.qty}
                  </p>
                </div>
                <p className="text-sm tabular-nums">
                  {formatPrice(item.price * item.qty)}
                </p>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 border border-gold/30 bg-gold/6 px-4 py-3 mb-6 text-xs text-ivory-muted">
            <Sparkles size={14} className="text-gold shrink-0" />
            Two free discovery samples have been added to your package.
          </div>
          <div className="flex justify-between items-baseline border-t border-line-soft pt-5">
            <span className="text-sm text-ivory-muted">Total paid</span>
            <span className="font-display text-2xl tabular-nums">
              {formatPrice(order.total)}
            </span>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Link href="/shop" className="btn-gold">
          Continue Shopping
        </Link>
        <Link href="/" className="btn-outline">
          Return Home
        </Link>
      </motion.div>
    </div>
  );
}
