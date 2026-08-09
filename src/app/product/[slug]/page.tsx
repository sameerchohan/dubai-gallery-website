import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { getProduct, getRelated, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Fragrance Not Found" };
  return {
    title: `${product.name} by ${product.brand} — ${product.concentration}`,
    description: `${product.description} Shop authentic ${product.brand} ${product.name} at Dubai Gallery Perfumery, Houston. From $${product.sizes[0].price}. Free U.S. shipping over $100.`,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} by ${product.brand}`,
      description: product.description,
      images: [{ url: product.image, width: 1200, height: 1500 }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelated(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.brand} ${product.name}`,
    image: [product.image, product.hoverImage],
    description: product.description,
    brand: { "@type": "Brand", name: product.brand },
    sku: product.id,
    category: `${product.category} Fragrance`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: product.sizes.map((s) => ({
      "@type": "Offer",
      price: s.price,
      priceCurrency: "USD",
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `/product/${product.slug}`,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Shop", item: "/shop" },
      {
        "@type": "ListItem",
        position: 3,
        name: `${product.brand} ${product.name}`,
        item: `/product/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailClient product={product} />

      {/* Related */}
      {related.length > 0 && (
        <section
          className="border-t border-line-soft bg-night-soft py-20"
          aria-labelledby="related-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <p className="eyebrow mb-3">Continue the journey</p>
              <h2
                id="related-heading"
                className="font-display text-3xl sm:text-4xl font-medium"
              >
                You may also <span className="text-gold-gradient italic">adore</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
