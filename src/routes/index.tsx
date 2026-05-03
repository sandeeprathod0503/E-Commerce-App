import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Categories } from "@/components/site/Categories";
import { FeaturedProducts } from "@/components/site/FeaturedProducts";
import { ParallaxShowcase } from "@/components/site/ParallaxShowcase";
import { CategoryCarousel } from "@/components/site/CategoryCarousel";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Features } from "@/components/site/Features";
import { Testimonials } from "@/components/site/Testimonials";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <ParallaxShowcase />
      <CategoryCarousel />
      <HowItWorks />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
