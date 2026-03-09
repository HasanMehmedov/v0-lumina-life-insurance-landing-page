"use client";

import { useState, forwardRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Check, Clock } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { AnimatedPrice } from "@/components/shared/animated-counter";
import { EmailCaptureForm } from "@/components/shared/email-capture-form";
import { SectionWrapper, SectionHeading } from "@/components/shared/section-wrapper";
import { WhyLumina } from "@/components/landing/why-lumina";
import {
  PRICING_CONFIG,
  calculateMonthlyPremium,
  getCoverageLabel,
} from "@/lib/pricing";
import { fadeInUp } from "@/lib/animations";

const COVERAGE_BENEFITS = [
  "Instant coverage approval",
  "No medical exam required*",
  "Claims paid in under 48 hours",
  "Cancel anytime, no fees",
  "24/7 customer support",
  "Global Re backed security",
];

interface PricingSectionProps {
  zipCode: string;
}

export const PricingSection = forwardRef<HTMLDivElement, PricingSectionProps>(
  function PricingSection({ zipCode }, ref) {
    const [coverage, setCoverage] = useState(PRICING_CONFIG.DEFAULT_COVERAGE);
    const [timeLeft, setTimeLeft] = useState(24);
    const monthlyPrice = calculateMonthlyPremium(coverage);

    // Countdown timer effect
    useEffect(() => {
      const interval = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 3600000); // Update every hour in production (here it's just for demo)
      
      return () => clearInterval(interval);
    }, []);

    return (
      <SectionWrapper
        ref={ref as React.Ref<HTMLElement>}
        id="pricing"
        className="bg-secondary/30"
        stagger
      >
        <SectionHeading
          title="Your Personalized Quote"
          subtitle={`Based on ZIP code ${zipCode || "—"}, here's your instant quote.`}
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
          {/* Pricing Card */}
          <motion.div variants={fadeInUp}>
            <Card className="relative overflow-hidden border-2 border-accent/20 p-8">
              {/* Badge */}
              <div className="absolute right-4 top-4">
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
                  <Check className="h-3 w-3" />
                  AI Verified
                </span>
              </div>

              {/* Price Display */}
              <div className="mb-8 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Monthly Premium
                </p>
                <div className="text-6xl font-bold text-foreground font-mono">
                  <AnimatedPrice value={monthlyPrice} className="text-6xl" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  for {getCoverageLabel(coverage)} coverage
                </p>
                
                {/* Countdown Timer */}
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-destructive/10 px-3 py-1.5 text-sm text-destructive">
                  <Clock className="h-4 w-4" />
                  <span className="font-semibold">Quote expires in {timeLeft}h</span>
                </div>
              </div>

              {/* Coverage Slider */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-medium text-foreground">
                    Coverage Amount
                  </label>
                  <span className="text-lg font-semibold text-accent font-mono">
                    {getCoverageLabel(coverage)}
                  </span>
                </div>

                <Slider
                  value={[coverage]}
                  onValueChange={([value]) => setCoverage(value)}
                  min={PRICING_CONFIG.MIN_COVERAGE}
                  max={PRICING_CONFIG.MAX_COVERAGE}
                  step={PRICING_CONFIG.STEP}
                  className="w-full"
                />

                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>$100K</span>
                  <span>$500K</span>
                  <span>$1M</span>
                </div>
              </div>

              {/* Benefits List */}
              <ul className="space-y-3 mb-8">
                {COVERAGE_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success/10">
                      <Check className="h-3 w-3 text-success" />
                    </div>
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Disclaimer */}
              <p className="text-xs text-muted-foreground text-center">
                *For coverage up to $500K, ages 18-50, subject to eligibility
              </p>
            </Card>
          </motion.div>

          {/* Email Capture */}
          <motion.div variants={fadeInUp}>
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Save Your Quote
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    We'll email you a detailed breakdown
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-lg bg-muted/50 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Coverage</span>
                    <span className="font-semibold font-mono">{getCoverageLabel(coverage)}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Monthly</span>
                    <span className="font-semibold font-mono">${monthlyPrice}/mo</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Annual</span>
                    <span className="font-semibold font-mono">${monthlyPrice * 12}/yr</span>
                  </div>
                </div>

                <EmailCaptureForm
                  buttonText="Save My Quote"
                  placeholder="your@email.com"
                />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Why Lumina - Value Reinforcement Block */}
        <WhyLumina />
      </SectionWrapper>
    );
  }
);
