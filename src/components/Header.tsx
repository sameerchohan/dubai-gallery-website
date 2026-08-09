"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/shop?house=arabian", label: "Arabian" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, openCart } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      {/* Announcement bar */}
      <div className="relative z-50 bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-night text-center text-[11px] font-semibold tracking-[0.28em] uppercase py-2 px-4">
        Free U.S. shipping over $100 · 100% authentic, always
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "glass border-b border-line shadow-header"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2 text-ivory hover:text-gold transition-colors cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>

            {/* Logo */}
            <Link href="/" className="group flex flex-col items-center lg:items-start">
              <span className="font-display text-xl sm:text-2xl tracking-[0.18em] text-gold-gradient font-semibold whitespace-nowrap">
                DUBAI GALLERY
              </span>
              <span className="text-[9px] tracking-[0.55em] uppercase text-ivory-muted group-hover:text-gold transition-colors duration-300 -mt-0.5">
                Perfumery
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
              {navLinks.map((link) => {
                const active = pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-[13px] tracking-[0.22em] uppercase transition-colors duration-300 py-2 ${
                      active ? "text-gold" : "text-ivory hover:text-gold-bright"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-400 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-3">
              <ThemeToggle />
              <Link
                href="/shop"
                className="hidden sm:flex p-2 text-ivory hover:text-gold transition-colors"
                aria-label="Search fragrances"
              >
                <Search size={20} strokeWidth={1.5} />
              </Link>
              <button
                onClick={openCart}
                className="relative p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
                aria-label={`Open shopping bag, ${count} items`}
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key="badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 flex h-4.5 w-4.5 min-w-[18px] min-h-[18px] items-center justify-center rounded-full bg-gold text-night text-[10px] font-bold"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 left-0 bottom-0 z-50 w-[85vw] max-w-sm bg-night-soft border-r border-line p-8 lg:hidden flex flex-col"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              role="dialog"
              aria-label="Navigation menu"
            >
              <div className="flex items-center justify-between mb-12">
                <span className="font-display text-lg tracking-[0.18em] text-gold-gradient font-semibold">
                  DUBAI GALLERY
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X size={22} strokeWidth={1.5} />
                </button>
              </div>
              <nav className="flex flex-col gap-2" aria-label="Mobile">
                {[{ href: "/", label: "Home" }, ...navLinks].map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      className="block py-4 font-display text-2xl text-ivory hover:text-gold transition-colors border-b border-line-soft"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto pt-8">
                <p className="eyebrow mb-3">Visit the Showroom</p>
                <p className="text-sm text-ivory-muted leading-relaxed">
                  5085 Westheimer Rd, Houston, TX
                  <br />
                  Mon–Sat 10–9 · Sun 11–7
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
