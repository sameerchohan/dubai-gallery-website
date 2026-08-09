"use client";

import { BadgeCheck, RefreshCcw, Sparkles, Truck } from "lucide-react";
import Reveal from "@/components/Reveal";

const items = [
  {
    icon: BadgeCheck,
    title: "100% Authentic",
    body: "Sourced from authorized distributors, batch-code verified",
  },
  {
    icon: Truck,
    title: "Free U.S. Shipping",
    body: "On every order over $100 — ships same day from Houston",
  },
  {
    icon: RefreshCcw,
    title: "30-Day Returns",
    body: "Unopened bottles, no questions, no restocking fees",
  },
  {
    icon: Sparkles,
    title: "2 Free Samples",
    body: "Hand-picked with every single order",
  },
];

export default function TrustBar() {
  return (
    <section
      className="border-b border-line-soft bg-night-soft"
      aria-label="Why shop with Dubai Gallery"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.07}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 text-center sm:text-left">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 text-gold">
                  <Icon size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[13px] font-semibold tracking-[0.08em] uppercase">
                    {title}
                  </p>
                  <p className="text-xs text-ivory-muted leading-relaxed mt-1">
                    {body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
