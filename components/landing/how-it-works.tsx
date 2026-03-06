"use client";

import { motion } from "framer-motion";
import { MapPin, Shield, CheckCircle, type LucideIcon } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/shared/section-wrapper";
import { HOW_IT_WORKS_STEPS } from "@/lib/constants";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  MapPin,
  Shield,
  CheckCircle,
};

export function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works" stagger>
      <SectionHeading
        title="How Lumina Works"
        subtitle="Get covered in three simple steps. No paperwork, no waiting rooms, no hassle."
      />

      {/* Bento Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {HOW_IT_WORKS_STEPS.map((item, index) => {
          const Icon = iconMap[item.icon] || CheckCircle;
          const isLarge = index === 0; // First item is larger on desktop

          return (
            <motion.div
              key={item.step}
              variants={fadeInUp}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-border bg-card p-8",
                "transition-all duration-300 hover:border-accent/50 hover:shadow-lg",
                isLarge && "md:col-span-1 md:row-span-1"
              )}
            >
              {/* Step Number Background */}
              <div className="absolute -right-4 -top-4 text-[120px] font-bold text-muted/30 leading-none select-none">
                {item.step}
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <Icon className="h-7 w-7" />
                </div>

                {/* Step Label */}
                <div className="mb-2 text-sm font-medium text-accent">
                  Step {item.step}
                </div>

                {/* Title */}
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Hover Accent Line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
