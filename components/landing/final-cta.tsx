"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FINAL_CTA } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function FinalCta() {
  const handleStarted = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          {/* Headline */}
          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance"
          >
            {FINAL_CTA.headline}
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 sm:text-xl text-pretty"
          >
            {FINAL_CTA.subheadline}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-accent blur-lg opacity-50" />
              <Button
                onClick={handleStarted}
                size="lg"
                className="relative h-14 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-semibold px-10 gap-2 shadow-xl"
              >
                {FINAL_CTA.ctaText}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
