import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70svh] flex flex-col items-center justify-center gap-7 px-4 text-center">
      <p className="font-display text-8xl text-gold-gradient font-medium">404</p>
      <div>
        <h1 className="font-display text-3xl mb-3">This scent has faded</h1>
        <p className="text-ivory-muted max-w-md leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist — but the vault
          holds five hundred fragrances that do.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/shop" className="btn-gold">
          Explore Fragrances
        </Link>
        <Link href="/" className="btn-outline">
          Return Home
        </Link>
      </div>
    </div>
  );
}
