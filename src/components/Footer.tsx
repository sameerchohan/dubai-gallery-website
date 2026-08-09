"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MapPin, Phone, Mail, Check } from "lucide-react";

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (pathname?.startsWith("/admin")) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative border-t border-line bg-night-soft">
      <div className="gold-rule absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div>
            <p className="font-display text-xl tracking-[0.18em] text-gold-gradient font-semibold mb-1">
              DUBAI GALLERY
            </p>
            <p className="text-[9px] tracking-[0.55em] uppercase text-ivory-muted mb-6">
              Perfumery
            </p>
            <p className="text-sm text-ivory-muted leading-relaxed mb-6 max-w-xs">
              Houston&apos;s destination for 100% authentic designer, niche and
              Arabian fragrances — sourced from authorized distributors and
              priced honestly, since 2012.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <InstagramIcon />, label: "Instagram" },
                { icon: <FacebookIcon />, label: "Facebook" },
                { icon: <YoutubeIcon />, label: "YouTube" },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-line text-ivory-muted hover:text-gold hover:border-gold transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer — Explore">
            <p className="eyebrow mb-6">Explore</p>
            <ul className="space-y-3.5">
              {[
                { href: "/shop", label: "All Fragrances" },
                { href: "/collections", label: "Collections" },
                { href: "/shop?category=Oud", label: "The Oud Vault" },
                { href: "/shop?house=arabian", label: "Arabian Houses" },
                { href: "/about", label: "Our Story" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-ivory-muted hover:text-gold transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-6">Visit Us</p>
            <ul className="space-y-4 text-sm text-ivory-muted">
              <li className="flex gap-3">
                <MapPin size={16} strokeWidth={1.5} className="text-gold shrink-0 mt-0.5" />
                <span>
                  5085 Westheimer Rd, Suite 2400
                  <br />
                  Houston, TX 77056
                  <br />
                  <span className="text-sand">Mon–Sat 10–9 · Sun 11–7</span>
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} strokeWidth={1.5} className="text-gold shrink-0" />
                <a href="tel:+17135550199" className="hover:text-gold transition-colors">
                  (713) 555-0199
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={16} strokeWidth={1.5} className="text-gold shrink-0" />
                <a
                  href="mailto:hello@dubaigalleryhouston.com"
                  className="hover:text-gold transition-colors"
                >
                  hello@dubaigalleryhouston.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="eyebrow mb-6">The List</p>
            <p className="text-sm text-ivory-muted leading-relaxed mb-5">
              First dibs on restocks, new arrivals and subscriber-only price
              drops.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-3 border border-gold/40 bg-gold/8 px-4 py-3.5">
                <Check size={16} className="text-gold" />
                <p className="text-sm text-gold-bright">
                  Welcome to the private list.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="input-lux"
                  autoComplete="email"
                />
                <button type="submit" className="btn-gold w-full">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-line-soft flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sand tracking-wide">
            © {new Date().getFullYear()} Dubai Gallery Perfumery LLC · Houston,
            TX. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-sand">
            <Link href="#" className="hover:text-gold transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-gold transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-gold transition-colors">
              Shipping &amp; Returns
            </Link>
          </div>
          {/* Payment marks */}
          <div className="flex items-center gap-2" aria-label="Accepted payment methods">
            {["VISA", "MC", "AMEX", "PAY"].map((m) => (
              <span
                key={m}
                className="border border-line-soft px-2 py-1 text-[9px] font-semibold tracking-wider text-sand"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
