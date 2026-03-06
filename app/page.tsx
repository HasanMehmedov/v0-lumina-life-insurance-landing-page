"use client";

import { useState, useRef } from "react";
import { HeroSection } from "@/components/landing/hero-section";
import { StickyHeader } from "@/components/landing/sticky-header";
import { TrustMarquee } from "@/components/landing/trust-marquee";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PricingSection } from "@/components/landing/pricing-section";
import { SuccessStories } from "@/components/landing/success-stories";
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel";
import { FaqSection } from "@/components/landing/faq-section";
import { Footer } from "@/components/landing/footer";
import { useScrollVisibility } from "@/hooks/use-scroll-visibility";

export default function LuminaLandingPage() {
  const [zipCode, setZipCode] = useState("");
  const [heroRef, isHeroHidden] = useScrollVisibility();
  const pricingRef = useRef<HTMLDivElement>(null);

  const handleQuoteRequest = (zip: string) => {
    setZipCode(zip);
    // Smooth scroll to pricing section
    setTimeout(() => {
      pricingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen">
      {/* Sticky Header - appears after hero scrolls off */}
      <StickyHeader isVisible={isHeroHidden} onCtaClick={scrollToTop} />

      {/* Hero Section */}
      <HeroSection ref={heroRef} onQuoteRequest={handleQuoteRequest} />

      {/* Trust Marquee */}
      <TrustMarquee />

      {/* Dynamic Pricing Section */}
      <PricingSection ref={pricingRef} zipCode={zipCode} />

      {/* How It Works */}
      <HowItWorks />

      {/* Success Stories */}
      <SuccessStories />

      {/* Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* FAQ Section */}
      <FaqSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
