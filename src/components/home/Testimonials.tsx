"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    quote:
      "I drove in from Dallas after checking their batch codes against my collection twice. Everything real, everything hundreds less than the mall. This is my shop now.",
    name: "Marcus T.",
    title: "Collector, Dallas",
  },
  {
    quote:
      "They let me try fifteen ouds without an ounce of pressure, then recommended a $34 Lattafa over a $300 bottle because it suited me better. That's how you earn a customer for life.",
    name: "Priya S.",
    title: "River Oaks, Houston",
  },
  {
    quote:
      "Ordered Aventus on a Tuesday morning, it was on my porch Wednesday with two samples I ended up buying full bottles of. Faster than the big sites and cheaper too.",
    name: "James R.",
    title: "Austin, TX",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      6000
    );
    return () => clearInterval(t);
  }, []);

  const active = testimonials[index];

  return (
    <section
      className="relative py-24 sm:py-32 bg-night-soft border-y border-line-soft overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="glow-gold w-[500px] h-[500px] -bottom-60 left-1/2 -translate-x-1/2" />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <Reveal>
          <p className="eyebrow mb-4">Words from our patrons</p>
          <h2 id="testimonials-heading" className="sr-only">
            Testimonials
          </h2>
          <div
            className="flex justify-center gap-1.5 mb-10"
            aria-label="Rated five stars"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="fill-gold text-gold" />
            ))}
          </div>
        </Reveal>

        <div className="relative min-h-[220px] sm:min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-display text-2xl sm:text-3xl leading-snug text-balance italic text-ivory">
                &ldquo;{active.quote}&rdquo;
              </p>
              <footer className="mt-8">
                <p className="text-sm tracking-[0.2em] uppercase text-gold">
                  {active.name}
                </p>
                <p className="text-xs text-sand mt-1.5">{active.title}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-400 cursor-pointer ${
                i === index ? "w-8 bg-gold" : "w-1.5 bg-sand/40 hover:bg-sand"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
