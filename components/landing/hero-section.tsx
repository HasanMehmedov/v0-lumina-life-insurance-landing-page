"use client";

import { useState, forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { HERO_CONTENT, TRUST_STATS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  onQuoteRequest: (zip: string) => void;
}

export const HeroSection = forwardRef<HTMLDivElement, HeroSectionProps>(
  function HeroSection({ onQuoteRequest }, ref) {
    const [zipCode, setZipCode] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [loadingStatus, setLoadingStatus] = useState("");
    const [error, setError] = useState("");

    const validateZip = (zip: string) => {
      return /^\d{5}$/.test(zip);
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (!zipCode) {
        setError("Please enter your ZIP code");
        return;
      }

      if (!validateZip(zipCode)) {
        setError("Please enter a valid 5-digit ZIP code");
        return;
      }

      // Start loading animation with cycling status text (2 seconds total)
      setIsLoading(true);
      setLoadingStatus("Searching local records...");
      
      // Cycle status text every 1 second
      const statusInterval = setInterval(() => {
        setLoadingStatus((prev) =>
          prev === "Searching local records..."
            ? "Calculating actuarial risk..."
            : "Searching local records..."
        );
      }, 1000);

      // Wait 2 seconds then stop loading
      await new Promise((resolve) => setTimeout(resolve, 2000));
      clearInterval(statusInterval);
      setIsLoading(false);
      setLoadingStatus("");

      // Trigger content reveal and smooth scroll
      onQuoteRequest(zipCode);
    };

    return (
      <section
        ref={ref}
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-primary"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }} />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center min-h-[400px] gap-4"
              >
                <LoadingSpinner variant="light" />
                <motion.p
                  key={loadingStatus}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="text-sm text-primary-foreground/70"
                >
                  {loadingStatus}
                </motion.p>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="text-center"
              >
                {/* Badge */}
                <motion.div variants={fadeInUp} className="mb-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm text-accent">
                    <Shield className="h-4 w-4" />
                    AI-Powered Coverage
                  </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                  variants={fadeInUp}
                  className="mx-auto max-w-5xl text-5xl font-bold tracking-tighter text-primary-foreground sm:text-5xl md:text-6xl lg:text-6xl text-balance leading-tight"
                >
                  {HERO_CONTENT.headline}
                </motion.h1>

                {/* Subheadline - tighter spacing */}
                <motion.p
                  variants={fadeInUp}
                  className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80 sm:text-xl text-pretty"
                >
                  {HERO_CONTENT.subheadline}
                </motion.p>

                {/* CTA Form - wider input */}
                <motion.form
                  variants={fadeInUp}
                  onSubmit={handleSubmit}
                  className="mx-auto mt-10 max-w-xl"
                >
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                      <Input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={5}
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ""))}
                        placeholder={HERO_CONTENT.zipPlaceholder}
                        className={cn(
                          "h-14 rounded-xl bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/60 text-lg focus:bg-white/20",
                          error && "border-destructive"
                        )}
                      />
                    </div>
                    <div className="relative group">
                      <div className="absolute -inset-1 rounded-xl bg-accent blur-xl opacity-60 group-hover:opacity-80 transition-opacity" />
                      <Button
                        type="submit"
                        size="lg"
                        className="relative h-14 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-semibold px-8 gap-2 shadow-2xl shadow-accent/30"
                      >
                        {HERO_CONTENT.ctaText}
                        <ArrowRight className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                  <AnimatePresence>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-2 text-sm text-destructive"
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.form>

                {/* Trust Stats */}
                <motion.div
                  variants={fadeInUp}
                  className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4"
                >
                  {TRUST_STATS.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-3xl font-bold text-accent sm:text-4xl font-mono">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-sm text-primary-foreground/70">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>
    );
  }
);
