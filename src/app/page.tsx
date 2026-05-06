import { BrandShowcase } from "@/components/home/brand-showcase";
import { CategorySection } from "@/components/home/category-section";
import { EditorialSplitSection } from "@/components/home/editorial-split-section";
import { FeaturedProductsGrid } from "@/components/home/featured-products-grid";
import { HeroSection } from "@/components/home/hero-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { ProductCarousel } from "@/components/home/product-carousel";
import { PromoStrip } from "@/components/home/promo-strip";
import { StoreMapSection } from "@/components/home/store-map-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { ValuePropsSection } from "@/components/home/value-props-section";

export default function Home() {
  return (
    <div className="space-y-10">
      <PromoStrip />
      <HeroSection />
      <ValuePropsSection />
      <CategorySection />
      <EditorialSplitSection />
      <ProductCarousel />
      <FeaturedProductsGrid />
      <BrandShowcase />
      <TestimonialsSection />
      <NewsletterSection />
      <StoreMapSection />
    </div>
  );
}
