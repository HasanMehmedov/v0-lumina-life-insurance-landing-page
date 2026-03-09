"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { HeroSection } from "@/components/landing/hero-section";
import { StickyHeader } from "@/components/landing/sticky-header";
import { TrustMarquee } from "@/components/landing/trust-marquee";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PricingSection } from "@/components/landing/pricing-section";
import { SuccessStories } from "@/components/landing/success-stories";
import { FaqSection } from "@/components/landing/faq-section";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { useScrollVisibility } from "@/hooks/use-scroll-visibility";

export default function LuminaLandingPage() {
  const [zipCode, setZipCode] = useState("");
  const [isQuoteRequested, setIsQuoteRequested] = useState(false);
  const [heroRef, isHeroHidden] = useScrollVisibility();
  const pricingRef = useRef<HTMLDivElement>(null);

  const handleQuoteRequest = (zip: string) => {
    setZipCode(zip);
    setIsQuoteRequested(true);
    
    // Smooth scroll to pricing section with custom easing (1.5s duration)
    setTimeout(() => {
      const targetElement = pricingRef.current;
      if (!targetElement) return;

      const startPosition = window.scrollY;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const distance = targetPosition - startPosition;
      const duration = 1500; // 1.5 seconds
      const startTime = performance.now();

      // Ease-out quintic curve: t => 1 - (1 - t)^5
      const easeOutQuintic = (t: number) => 1 - Math.pow(1 - t, 5);

      const animateScroll = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = easeOutQuintic(progress);
        
        window.scrollTo(0, startPosition + distance * easeProgress);

        if (progress < 1) {
          requestAnimationFrame(animateScroll);
        }
      };

      requestAnimationFrame(animateScroll);
    }, 2000); // Wait for 2s loading state to complete
  };

  const scrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen">
      {/* Sticky Header - appears after hero scrolls off */}
      <StickyHeader 
        isVisible={isHeroHidden && isQuoteRequested} 
        onCtaClick={scrollToPricing}
      />

      {/* Hero Section */}
      <HeroSection ref={heroRef} onQuoteRequest={handleQuoteRequest} />

      {/* Trust Marquee - always visible */}
      <TrustMarquee />

      {/* Progressive Disclosure: Show rest of content after ZIP submitted */}
      {isQuoteRequested && (
        <>
          {/* Dynamic Pricing Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <PricingSection ref={pricingRef} zipCode={zipCode} />
          </motion.div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <HowItWorks />
          </motion.div>

          {/* Success Stories (Success Wall with verified claims) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SuccessStories />
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <FaqSection />
          </motion.div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <FinalCta />
          </motion.div>
        </>
      )}

      {/* Footer */}
      <Footer />
    </main>
  );
}
