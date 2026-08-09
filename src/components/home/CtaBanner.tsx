"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/lib/products";

export default function CtaBanner() {
  return (
    <section className="relative py-28 sm:py-40 overflow-hidden" aria-labelledby="cta-heading">
      <Image
        src={IMAGES.desertSunset}
        alt="Golden landscape bathed in sunset light"
        fill
        sizes="100vw"
        className="object-cover"
      />
      {/* Fixed dark scrim — cinematic in both themes */}
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)]" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 text-center photo-dark">
        <Reveal>
          <p className="text-[11px] tracking-[0.42em] uppercase font-semibold text-[#e3c07f] mb-5">
            Come smell for yourself
          </p>
          <h2
            id="cta-heading"
            className="font-display text-4xl sm:text-6xl font-medium text-balance leading-[1.1] mb-6 text-[#f4efe6]"
          >
            Visit our Houston
            <br />
            <span className="text-gold-gradient-bright italic">showroom</span>
          </h2>
          <p className="text-[#cfc8ba] leading-relaxed max-w-xl mx-auto mb-10">
            Five hundred bottles open to try, zero pressure to buy. Find us in
            the Galleria district — or order online and we&apos;ll ship the same
            day with two free samples in every box.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/shop" className="btn-gold w-full sm:w-auto">
              Shop Online
            </Link>
            <Link href="/about" className="btn-outline-light w-full sm:w-auto">
              Plan Your Visit
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
