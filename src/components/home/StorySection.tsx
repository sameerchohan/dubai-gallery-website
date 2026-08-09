"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/lib/products";

const stats = [
  { value: "500+", label: "Fragrances in stock" },
  { value: "40+", label: "World-renowned houses" },
  { value: "100%", label: "Authentic, batch-verified" },
  { value: "2012", label: "Serving Houston since" },
];

export default function StorySection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative py-24 sm:py-36 overflow-hidden" aria-labelledby="story-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Images */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.div
                style={reduce ? undefined : { y: imgY }}
                className="absolute inset-[-10%]"
              >
                <Image
                  src={IMAGES.souk}
                  alt="Spices and treasures in a traditional Middle Eastern souk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
            {/* Floating secondary image */}
            <Reveal
              delay={0.2}
              className="absolute -bottom-10 -right-4 sm:right-[-3rem] w-48 sm:w-64 border-[6px] border-night shadow-2xl hidden sm:block"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={IMAGES.atelier}
                  alt="Fine fragrance flacons on display"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </div>
            </Reveal>
            {/* Gold frame accent */}
            <div className="absolute -top-5 -left-5 w-32 h-32 border-t border-l border-gold/50 pointer-events-none hidden sm:block" />
          </div>

          {/* Copy */}
          <div>
            <Reveal>
              <p className="eyebrow mb-5">Our Story</p>
              <h2
                id="story-heading"
                className="font-display text-4xl sm:text-5xl font-medium leading-[1.12] text-balance mb-7"
              >
                Born of Dubai&apos;s souks.
                <br />
                At home in <span className="text-gold-gradient italic">Houston.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-ivory-muted leading-relaxed mb-5">
                Our family learned fragrance the old way — in the covered lanes
                of Dubai&apos;s perfume souk, where scent is judged by nose, not
                by label. In 2012 we brought that tradition to Houston, opening
                a small shop with one promise: real bottles, real prices.
              </p>
              <p className="text-ivory-muted leading-relaxed mb-10">
                Today we stock more than five hundred fragrances — the icons of
                Paris, the legends of niche perfumery and the great Arabian
                houses — every one sourced through authorized distributors,
                batch-code verified, and priced honestly below retail.
              </p>
            </Reveal>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={0.15 + i * 0.07}>
                  <p className="font-display text-3xl text-gold-gradient mb-1 tabular-nums">
                    {s.value}
                  </p>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-sand leading-snug">
                    {s.label}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <Link href="/about" className="btn-outline">
                Read Our Story
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
