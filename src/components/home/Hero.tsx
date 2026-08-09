"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { IMAGES } from "@/lib/products";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[88svh] flex items-center justify-center overflow-hidden"
      aria-label="Dubai Gallery Perfumery"
    >
      {/* Parallax background — stays cinematic in both themes */}
      <motion.div
        style={reduce ? undefined : { y: bgY }}
        className="absolute inset-0 scale-110"
      >
        <Image
          src={IMAGES.heroMain}
          alt="A collection of luxury perfume flacons glowing in warm light"
          fill
          priority
          sizes="100vw"
          className="object-cover animate-kenburns"
        />
      </motion.div>
      {/* Fixed dark scrim over photo; short fade into the page background */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.45)_100%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-night to-transparent" />

      {/* Ambient glows */}
      <div className="glow-gold w-[500px] h-[500px] -top-40 -left-40 animate-float" />
      <div
        className="glow-gold w-[400px] h-[400px] bottom-0 right-0 animate-float"
        style={{ animationDelay: "-3.5s" }}
      />

      {/* Content */}
      <motion.div
        style={reduce ? undefined : { opacity: fade }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto photo-dark"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="text-[11px] tracking-[0.42em] uppercase font-semibold text-[#e3c07f] mb-6"
        >
          Houston&apos;s Fragrance Destination · Est. 2012
        </motion.p>

        <h1 className="font-display text-balance text-5xl sm:text-6xl lg:text-8xl leading-[1.05] font-medium text-[#f4efe6]">
          <motion.span
            className="block overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
            >
              Legendary Scents.
            </motion.span>
          </motion.span>
          <motion.span className="block overflow-hidden">
            <motion.span
              className="block text-gold-gradient-bright italic pb-3"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
            >
              Honest Prices.
            </motion.span>
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85, ease: EASE }}
          className="mt-7 text-base sm:text-lg text-[#cfc8ba] max-w-xl mx-auto leading-relaxed"
        >
          100% authentic designer, niche and Arabian fragrances — up to 40%
          below retail, shipped free across the U.S. from our Houston showroom.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: EASE }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/shop" className="btn-gold w-full sm:w-auto">
            Shop Best Sellers
          </Link>
          <Link href="/collections" className="btn-outline-light w-full sm:w-auto">
            Explore Collections
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-sand"
        aria-hidden
      >
        <span className="text-[9px] tracking-[0.4em] uppercase">Discover</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={16} strokeWidth={1.5} />
        </motion.span>
      </motion.div>
    </section>
  );
}
