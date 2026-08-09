import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IMAGES } from "@/lib/products";

export const metadata: Metadata = {
  title: "Our Story — From Dubai's Souks to Houston's Galleria",
  description:
    "Dubai Gallery Perfumery is a family-run Houston fragrance retailer. 100% authentic designer, niche and Arabian perfume sourced from authorized distributors since 2012.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "100% authentic, proven",
    body: "Every bottle comes from authorized distributors and is batch-code verified before it hits our shelves. We'd rather lose a sale than sell a fake.",
  },
  {
    title: "Honest prices",
    body: "We're a lean family business, not a department store. Our margins are thin on purpose — most bottles run 20–40% below mall retail.",
  },
  {
    title: "Curation by nose",
    body: "We stock what's genuinely good, not just what's hyped. A $34 Lattafa earns shelf space next to a $585 Kurkdjian if it deserves it.",
  },
];

const timeline = [
  {
    year: "2012",
    title: "A corner shop on Hillcroft",
    body: "The family opens a small fragrance counter in southwest Houston, importing Arabian attars and ouds the local malls had never heard of.",
  },
  {
    year: "2016",
    title: "The Galleria showroom",
    body: "Dubai Gallery moves to Westheimer Road — a proper showroom where designer, niche and Arabian houses finally share the same shelves.",
  },
  {
    year: "2019",
    title: "Online, nationwide",
    body: "The web store launches with same-day shipping from Houston. Batch-code verification becomes standard on every inbound shipment.",
  },
  {
    year: "2022",
    title: "The trade desk",
    body: "A wholesale program opens for Texas boutiques, barbershops and hotels — the same authentic stock, at trade pricing.",
  },
  {
    year: "2025",
    title: "Five hundred bottles strong",
    body: "Customers in all fifty states. Over 500 fragrances in stock. And still the same rule: every bottle chosen by nose, never by hype.",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative min-h-[60svh] flex items-end overflow-hidden">
        <Image
          src={IMAGES.burjNight}
          alt="The Burj Al Arab and Dubai coastline — where our story began"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Fixed dark scrim, short fade into page background */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-night to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 w-full photo-dark">
          <Reveal>
            <p className="text-[11px] tracking-[0.42em] uppercase font-semibold text-[#e3c07f] mb-4">
              Our Story
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-medium text-balance max-w-3xl leading-[1.05] text-[#f4efe6]">
              From Dubai&apos;s souks to
              <span className="text-gold-gradient-bright italic"> Houston&apos;s Galleria</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">
          <Reveal>
            <div className="relative aspect-[4/5]">
              <Image
                src={IMAGES.souk}
                alt="The spice and perfume souks where our family learned the trade"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-40 h-40 border-b border-r border-gold/50 pointer-events-none hidden sm:block" />
            </div>
          </Reveal>
          <div className="lg:pt-10">
            <Reveal>
              <p className="eyebrow mb-5">Who we are</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium leading-snug mb-7">
                A family business with
                <br />
                a <span className="text-gold-gradient italic">very good nose.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-5 text-ivory-muted leading-[1.85]">
                <p>
                  Our family learned fragrance in the covered lanes of Dubai&apos;s
                  perfume souk, where oud is judged like jewellers judge stones —
                  by grain, by weight, by the slow bloom of resin on warm skin.
                  When we settled in Houston, we couldn&apos;t find a shop that
                  treated fragrance that seriously. So in 2012, we opened one.
                </p>
                <p>
                  We&apos;re a retailer, plainly said — we don&apos;t blend our own
                  perfume, and we don&apos;t pretend to. What we do is source the
                  real thing: designer icons, niche legends and the great Arabian
                  houses, bought through authorized distributors, batch-code
                  verified on arrival, and sold at prices a mall can&apos;t match
                  because our overhead isn&apos;t a mall&apos;s.
                </p>
                <p>
                  Walk into the showroom and you can try anything on the wall —
                  five hundred bottles and counting — with advice that starts
                  with your skin and your budget, not our margin.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-night-soft border-y border-line-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <p className="eyebrow mb-4">What we stand by</p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium">
              The house <span className="text-gold-gradient italic">rules</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="glass-card p-9 h-full">
                  <p className="font-display text-4xl text-gold-gradient mb-5 tabular-nums">
                    0{i + 1}
                  </p>
                  <h3 className="font-display text-xl mb-3">{v.title}</h3>
                  <p className="text-sm text-ivory-muted leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-24">
        <Reveal className="text-center mb-16">
          <p className="eyebrow mb-4">The journey</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium">
            2012 — <span className="text-gold-gradient italic">Today</span>
          </h2>
        </Reveal>
        <ol className="relative border-l border-line ml-4 sm:ml-0 sm:mx-auto space-y-14">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.06}>
              <li className="relative pl-10">
                <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-gold shadow-[0_0_12px_rgba(198,161,91,0.8)]" />
                <p className="font-display text-2xl text-gold-gradient mb-1 tabular-nums">
                  {t.year}
                </p>
                <h3 className="font-display text-xl mb-2">{t.title}</h3>
                <p className="text-sm text-ivory-muted leading-relaxed max-w-xl">
                  {t.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Visit CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden py-20 px-8 text-center photo-dark">
            <Image
              src={IMAGES.goldAbstract}
              alt=""
              aria-hidden
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/70" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl sm:text-4xl font-medium mb-5 text-[#f4efe6]">
                Visit the <span className="text-gold-gradient-bright italic">showroom</span>
              </h2>
              <p className="text-[#cfc8ba] max-w-md mx-auto mb-3">
                5085 Westheimer Rd, Suite 2400 · Houston, TX 77056
              </p>
              <p className="text-[#cfc8ba] max-w-md mx-auto mb-8">
                Mon–Sat 10–9 · Sun 11–7 · (713) 555-0199
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/shop" className="btn-gold">
                  Shop the Collection
                </Link>
                <Link href="/#wholesale" className="btn-outline-light">
                  Wholesale Inquiries
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
