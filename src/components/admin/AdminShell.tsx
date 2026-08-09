"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  Store,
  X,
} from "lucide-react";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavItems = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="space-y-1.5" aria-label="Admin">
      {nav.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname?.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3.5 px-4 py-3 text-[13px] tracking-[0.08em] transition-all duration-300 border-l-2 ${
              active
                ? "border-gold bg-gold/10 text-gold-bright"
                : "border-transparent text-ivory-muted hover:text-ivory hover:bg-white/4"
            }`}
          >
            <Icon size={17} strokeWidth={1.5} />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="theme-dark min-h-svh flex bg-night text-ivory">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-line-soft bg-night-soft sticky top-0 h-svh">
        <div className="px-6 py-7 border-b border-line-soft">
          <Link href="/admin" className="block">
            <span className="font-display text-lg tracking-[0.14em] text-gold-gradient font-semibold">
              DUBAI GALLERY
            </span>
            <span className="block text-[9px] tracking-[0.4em] uppercase text-sand mt-0.5">
              Owner Console
            </span>
          </Link>
        </div>
        <div className="flex-1 py-6 px-3">
          <NavItems />
        </div>
        <div className="p-4 border-t border-line-soft space-y-3">
          <div className="px-3 py-2.5 bg-gold/8 border border-gold/25 text-[11px] text-gold-bright leading-relaxed">
            Sample mode — changes persist in this browser only.
          </div>
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2.5 text-[13px] text-ivory-muted hover:text-gold transition-colors"
          >
            <Store size={16} strokeWidth={1.5} />
            View Storefront
          </Link>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 glass border-b border-line-soft flex items-center justify-between px-4 h-16">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 text-ivory cursor-pointer"
          aria-label="Open admin menu"
        >
          <Menu size={20} />
        </button>
        <span className="font-display text-sm tracking-[0.14em] text-gold-gradient font-semibold">
          OWNER CONSOLE
        </span>
        <Link href="/" aria-label="View storefront" className="p-2 text-ivory">
          <Store size={18} strokeWidth={1.5} />
        </Link>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/70 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-night-soft border-r border-line-soft p-5 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-base tracking-[0.14em] text-gold-gradient font-semibold">
                  OWNER CONSOLE
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-ivory cursor-pointer"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
              <NavItems onNavigate={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Content */}
      <main className="flex-1 min-w-0 pt-16 lg:pt-0">
        <div className="p-5 sm:p-8 lg:p-10 max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
