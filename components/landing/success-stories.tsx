"use client";

import { motion } from "framer-motion";
import { User, CheckCircle, Quote, BadgeCheck, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionWrapper, SectionHeading } from "@/components/shared/section-wrapper";
import { SUCCESS_STORIES } from "@/lib/constants";
import { getCoverageLabel } from "@/lib/pricing";
import { fadeInUp } from "@/lib/animations";

const CLAIM_DATES = ["18 months ago", "12 months ago", "6 months ago"];

export function SuccessStories() {
  return (
    <SectionWrapper id="stories" stagger>
      <SectionHeading
        title="Success Wall: Real Claims, Real People"
        subtitle="Stories of families protected when it mattered most. Every claim verified and settled."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SUCCESS_STORIES.map((story, index) => (
          <motion.div key={story.id} variants={fadeInUp}>
            <Card className="group relative h-full flex flex-col overflow-hidden border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              {/* Verified Claim Badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-lg bg-success/10 px-3 py-1.5 text-xs font-semibold text-success border border-success/20">
                <BadgeCheck className="h-4 w-4" />
                <span>Verified Claim</span>
              </div>

              {/* Header */}
              <div className="flex items-center gap-4 p-6 border-b border-border">
                {/* Avatar Placeholder */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                  <User className="h-7 w-7 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{story.name}</h3>
                  <span className="inline-flex items-center rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                    {getCoverageLabel(story.coverage)} Coverage
                  </span>
                </div>
              </div>

              {/* Quote */}
              <div className="flex-1 p-6">
                <div className="relative">
                  <Quote className="absolute -left-1 -top-2 h-8 w-8 text-muted/30" />
                  <p className="relative z-10 pl-6 text-muted-foreground leading-relaxed italic">
                    "{story.quote}"
                  </p>
                </div>
              </div>

              {/* Outcome */}
              <div className="p-6 pt-0">
                <div className="flex items-start gap-3 rounded-lg bg-success/5 p-4 mb-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/20">
                    <CheckCircle className="h-4 w-4 text-success" />
                  </div>
                  <p className="text-sm text-foreground/80">
                    {story.outcome}
                  </p>
                </div>
                
                {/* Date */}
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{CLAIM_DATES[index]}</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
