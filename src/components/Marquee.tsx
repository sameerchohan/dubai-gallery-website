const houses = [
  "CHANEL",
  "DIOR",
  "MAISON FRANCIS KURKDJIAN",
  "GIORGIO ARMANI",
  "VERSACE",
  "YVES SAINT LAURENT",
  "LANCÔME",
  "PRADA",
  "DOLCE & GABBANA",
  "MIU MIU",
  "LATTAFA",
  "SWISS ARABIAN",
  "AJMAL",
];

export default function Marquee() {
  const row = [...houses, ...houses];
  return (
    <div
      className="relative overflow-hidden border-y border-line bg-night-soft py-5"
      aria-label="Fragrance houses carried by Dubai Gallery"
    >
      <div className="flex w-max animate-marquee gap-14 pr-14">
        {row.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="flex items-center gap-14 whitespace-nowrap text-[13px] tracking-[0.35em] text-sand font-medium"
          >
            {name}
            <span className="text-gold text-[8px]" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-night-soft to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-night-soft to-transparent" />
    </div>
  );
}
