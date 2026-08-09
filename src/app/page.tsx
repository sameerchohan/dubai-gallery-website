import Hero from "@/components/home/Hero";
import Marquee from "@/components/Marquee";
import TrustBar from "@/components/home/TrustBar";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CollectionsShowcase from "@/components/home/CollectionsShowcase";
import StorySection from "@/components/home/StorySection";
import Testimonials from "@/components/home/Testimonials";
import CtaBanner from "@/components/home/CtaBanner";
import ContactStrip from "@/components/home/ContactStrip";
import { collections, getFeatured } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <TrustBar />
      <FeaturedProducts products={getFeatured()} />
      <CollectionsShowcase collections={collections} />
      <StorySection />
      <Testimonials />
      <CtaBanner />
      <ContactStrip />
    </>
  );
}
