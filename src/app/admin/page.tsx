"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Package,
  ShoppingCart,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useAdminOrders, useAdminProducts } from "@/context/AdminStore";
import { revenueSeries } from "@/lib/adminData";
import { formatPrice } from "@/lib/format";

const statusStyles: Record<string, string> = {
  New: "bg-sky-500/12 text-sky-300 border-sky-500/30",
  Processing: "bg-amber-500/12 text-amber-300 border-amber-500/30",
  Shipped: "bg-violet-500/12 text-violet-300 border-violet-500/30",
  Delivered: "bg-emerald-500/12 text-emerald-300 border-emerald-500/30",
  Cancelled: "bg-red-500/12 text-red-300 border-red-500/30",
};

export default function AdminDashboard() {
  const { orders, ready: ordersReady } = useAdminOrders();
  const { products, ready: productsReady } = useAdminProducts();
  const [hovered, setHovered] = useState<number | null>(null);

  const activeOrders = useMemo(
    () => orders.filter((o) => o.status !== "Cancelled"),
    [orders]
  );
  const revenue = useMemo(
    () => activeOrders.reduce((s, o) => s + o.total, 0),
    [activeOrders]
  );
  const aov = activeOrders.length ? Math.round(revenue / activeOrders.length) : 0;
  const lowStock = useMemo(
    () => products.filter((p) => p.stock <= 5),
    [products]
  );
  const series = useMemo(() => revenueSeries(orders), [orders]);
  const maxValue = Math.max(...series.map((s) => s.value), 1);
  const peakIndex = series.findIndex((s) => s.value === maxValue);

  if (!ordersReady || !productsReady) {
    return (
      <div className="space-y-6" aria-busy>
        <div className="h-8 w-56 bg-night-raised animate-pulse" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 bg-night-raised animate-pulse" />
          ))}
        </div>
        <div className="h-72 bg-night-raised animate-pulse" />
      </div>
    );
  }

  const kpis = [
    {
      label: "Revenue · 30 days",
      value: formatPrice(revenue),
      icon: Wallet,
      hint: `${activeOrders.length} paid orders`,
    },
    {
      label: "Orders · 30 days",
      value: String(orders.length),
      icon: ShoppingCart,
      hint: `${orders.filter((o) => o.status === "New").length} awaiting action`,
    },
    {
      label: "Average order",
      value: formatPrice(aov),
      icon: TrendingUp,
      hint: "excl. cancelled",
    },
    {
      label: "Low stock",
      value: String(lowStock.length),
      icon: AlertTriangle,
      hint: lowStock.length ? "needs reorder" : "all healthy",
      alert: lowStock.length > 0,
    },
  ];

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl font-medium">Dashboard</h1>
          <p className="text-sm text-sand mt-1.5">
            Storefront performance at a glance — last 30 days.
          </p>
        </div>
        <Link
          href="/admin/products"
          className="btn-gold !py-3 !px-6 !text-[11px]"
        >
          Manage Products
        </Link>
      </header>

      {/* KPI tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(({ label, value, icon: Icon, hint, alert }) => (
          <div key={label} className="glass-card p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] tracking-[0.18em] uppercase text-sand">
                {label}
              </span>
              <Icon
                size={16}
                strokeWidth={1.5}
                className={alert ? "text-red-400" : "text-gold"}
              />
            </div>
            <p className="font-display text-2xl sm:text-3xl tabular-nums text-ivory">
              {value}
            </p>
            <p
              className={`text-[11px] mt-1.5 ${alert ? "text-red-400" : "text-sand"}`}
            >
              {hint}
            </p>
          </div>
        ))}
      </div>

      {/* Revenue chart */}
      <section className="glass-card p-6 sm:p-8" aria-label="Daily revenue, last 14 days">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-lg">Daily Revenue</h2>
            <p className="text-xs text-sand mt-1">Last 14 days · USD</p>
          </div>
        </div>
        <div className="relative">
          <div
            className="flex items-end gap-[6px] h-48 border-b border-line-soft"
            role="img"
            aria-label={`Bar chart of daily revenue. Peak of ${formatPrice(maxValue)} on ${series[peakIndex]?.label}.`}
          >
            {series.map((d, i) => (
              <div
                key={d.label}
                className="relative flex-1 h-full flex items-end cursor-default"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div
                  className={`w-full rounded-t-[4px] transition-all duration-300 ${
                    hovered === i ? "bg-gold-bright" : "bg-gold/75"
                  }`}
                  style={{ height: `${Math.max((d.value / maxValue) * 100, d.value > 0 ? 3 : 0)}%` }}
                />
                {/* Peak direct label */}
                {i === peakIndex && d.value > 0 && hovered === null && (
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-ivory-muted tabular-nums whitespace-nowrap">
                    {formatPrice(d.value)}
                  </span>
                )}
                {/* Tooltip */}
                {hovered === i && (
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-10 bg-night-raised border border-line px-3 py-2 whitespace-nowrap pointer-events-none shadow-xl">
                    <p className="text-[10px] text-sand">{d.label}</p>
                    <p className="text-sm text-ivory tabular-nums font-medium">
                      {formatPrice(d.value)}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-[6px] mt-2">
            {series.map((d, i) => (
              <span
                key={d.label}
                className={`flex-1 text-center text-[9px] tabular-nums ${
                  i % 2 === 0 ? "text-sand" : "text-transparent"
                }`}
              >
                {d.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
        {/* Recent orders */}
        <section className="glass-card p-6 sm:p-8" aria-labelledby="recent-orders">
          <div className="flex items-center justify-between mb-6">
            <h2 id="recent-orders" className="font-display text-lg">
              Recent Orders
            </h2>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-gold hover:text-gold-bright transition-colors"
            >
              View all <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr className="text-left text-[10px] tracking-[0.16em] uppercase text-sand border-b border-line-soft">
                  <th className="pb-3 font-medium">Order</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 7).map((o) => (
                  <tr key={o.id} className="border-b border-line-soft/50">
                    <td className="py-3.5 tabular-nums text-gold">{o.orderNumber}</td>
                    <td className="py-3.5 text-ivory-muted">{o.customer}</td>
                    <td className="py-3.5">
                      <span
                        className={`inline-block border px-2.5 py-1 text-[10px] tracking-wide ${statusStyles[o.status]}`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right tabular-nums">
                      {formatPrice(o.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Low stock */}
        <section className="glass-card p-6 sm:p-8 self-start" aria-labelledby="low-stock">
          <div className="flex items-center justify-between mb-6">
            <h2 id="low-stock" className="font-display text-lg">
              Low Stock
            </h2>
            <Package size={16} className="text-gold" strokeWidth={1.5} />
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-sand">All inventory levels are healthy.</p>
          ) : (
            <ul className="space-y-4">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm line-clamp-1">{p.name}</p>
                    <p className="text-[11px] text-sand">{p.brand}</p>
                  </div>
                  <span
                    className={`shrink-0 border px-2.5 py-1 text-[11px] tabular-nums ${
                      p.stock === 0
                        ? "border-red-500/40 text-red-300 bg-red-500/10"
                        : "border-amber-500/40 text-amber-300 bg-amber-500/10"
                    }`}
                  >
                    {p.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
