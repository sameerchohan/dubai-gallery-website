"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useAdminOrders } from "@/context/AdminStore";
import type { AdminOrder } from "@/lib/adminData";
import { formatPrice } from "@/lib/format";

const allStatuses: AdminOrder["status"][] = [
  "New",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const statusStyles: Record<string, string> = {
  New: "bg-sky-500/12 text-sky-300 border-sky-500/30",
  Processing: "bg-amber-500/12 text-amber-300 border-amber-500/30",
  Shipped: "bg-violet-500/12 text-violet-300 border-violet-500/30",
  Delivered: "bg-emerald-500/12 text-emerald-300 border-emerald-500/30",
  Cancelled: "bg-red-500/12 text-red-300 border-red-500/30",
};

export default function AdminOrdersPage() {
  const { orders, ready, updateOrderStatus } = useAdminOrders();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = orders;
    if (statusFilter !== "All")
      list = list.filter((o) => o.status === statusFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.email.toLowerCase().includes(q)
      );
    }
    return list;
  }, [orders, query, statusFilter]);

  if (!ready) {
    return <div className="h-96 bg-night-raised animate-pulse" aria-busy />;
  }

  return (
    <div className="space-y-7">
      <header>
        <h1 className="font-display text-3xl font-medium">Orders</h1>
        <p className="text-sm text-sand mt-1.5">
          {orders.length} orders in the last 30 days.
        </p>
      </header>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            size={15}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-sand pointer-events-none"
          />
          <label htmlFor="order-search" className="sr-only">
            Search orders
          </label>
          <input
            id="order-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by order #, customer or email…"
            className="input-lux !pl-11 !py-3"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...allStatuses].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              aria-pressed={statusFilter === s}
              className={`px-3.5 py-2 text-xs border transition-all duration-300 cursor-pointer ${
                statusFilter === s
                  ? "border-gold bg-gold/12 text-gold-bright"
                  : "border-line-soft text-ivory-muted hover:border-gold/40"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Orders list */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="glass-card px-6 py-16 text-center text-sand">
            No orders match your filters.
          </div>
        )}
        {filtered.map((o) => {
          const open = expanded === o.id;
          return (
            <div key={o.id} className="glass-card overflow-hidden">
              <button
                onClick={() => setExpanded(open ? null : o.id)}
                aria-expanded={open}
                className="w-full grid grid-cols-[1fr_auto] sm:grid-cols-[130px_1fr_120px_110px_130px_32px] gap-3 sm:gap-4 items-center px-5 py-4 text-left cursor-pointer hover:bg-white/2 transition-colors"
              >
                <span className="text-gold tabular-nums text-sm">{o.orderNumber}</span>
                <span className="hidden sm:block min-w-0">
                  <span className="block text-sm text-ivory line-clamp-1">{o.customer}</span>
                  <span className="block text-[11px] text-sand line-clamp-1">{o.email}</span>
                </span>
                <span className="hidden sm:block text-xs text-sand tabular-nums">
                  {new Date(o.date).toLocaleDateString("en-AE", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
                <span className="hidden sm:block text-sm tabular-nums text-right">
                  {formatPrice(o.total)}
                </span>
                <span className="justify-self-end sm:justify-self-start">
                  <span
                    className={`inline-block border px-2.5 py-1 text-[10px] tracking-wide ${statusStyles[o.status]}`}
                  >
                    {o.status}
                  </span>
                </span>
                <ChevronDown
                  size={15}
                  className={`hidden sm:block text-sand transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-5 pb-5 pt-1 border-t border-line-soft">
                      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 pt-4">
                        {/* Items */}
                        <div>
                          <p className="text-[10px] tracking-[0.18em] uppercase text-sand mb-3">
                            Items
                          </p>
                          <ul className="space-y-2.5">
                            {o.items.map((it, i) => (
                              <li
                                key={i}
                                className="flex justify-between text-sm gap-4"
                              >
                                <span className="text-ivory-muted">
                                  {it.brand} —{" "}
                                  <span className="text-ivory">{it.name}</span>{" "}
                                  <span className="text-sand">
                                    {it.ml}ml × {it.qty}
                                  </span>
                                </span>
                                <span className="tabular-nums shrink-0">
                                  {formatPrice(it.price * it.qty)}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex justify-between mt-4 pt-3 border-t border-line-soft text-sm">
                            <span className="text-sand">
                              Payment: <span className="text-ivory-muted">{o.payment}</span>
                            </span>
                            <span className="font-medium tabular-nums">
                              Total {formatPrice(o.total)}
                            </span>
                          </div>
                        </div>

                        {/* Status control */}
                        <div>
                          <p className="text-[10px] tracking-[0.18em] uppercase text-sand mb-3">
                            Update Status
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {allStatuses.map((s) => (
                              <button
                                key={s}
                                onClick={() => updateOrderStatus(o.id, s)}
                                aria-pressed={o.status === s}
                                className={`px-3 py-1.5 text-[11px] border transition-all cursor-pointer ${
                                  o.status === s
                                    ? statusStyles[s]
                                    : "border-line-soft text-sand hover:border-gold/40 hover:text-ivory"
                                }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
