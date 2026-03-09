"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Headphones, Zap, Heart, Check, X, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { WHY_LUMINA_REASONS, PLAN_COMPARISON } from "@/lib/constants";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Shield,
  Lock,
  Headphones,
  Zap,
  Heart,
};

export function WhyLumina() {
  return (
    <motion.div
      variants={fadeInUp}
      className="mt-12"
    >
      <Card className="p-8 shadow-sm border-border/50">
        <h3 className="text-2xl font-bold text-foreground mb-8 text-balance">
          Why Lumina?
        </h3>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Column - Hard Reasons to Buy */}
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-6">
              Hard Reasons to Buy
            </h4>
            <ul className="space-y-4">
              {WHY_LUMINA_REASONS.map((reason) => {
                const Icon = iconMap[reason.icon] || Shield;
                return (
                  <li
                    key={reason.title}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {reason.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {reason.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column - Plan Comparison Table */}
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-6">
              Plan Comparison
            </h4>
            <div className="overflow-hidden rounded-lg border border-border">
              {/* Table Header */}
              <div className="grid grid-cols-3 bg-muted/50">
                <div className="p-4 text-sm font-semibold text-foreground">
                  Feature
                </div>
                <div className="p-4 text-sm font-semibold text-accent text-center">
                  Lumina
                </div>
                <div className="p-4 text-sm font-semibold text-muted-foreground text-center">
                  Legacy Insurers
                </div>
              </div>

              {/* Table Rows */}
              {PLAN_COMPARISON.map((row, index) => (
                <div
                  key={row.feature}
                  className={cn(
                    "grid grid-cols-3",
                    index !== PLAN_COMPARISON.length - 1 && "border-b border-border"
                  )}
                >
                  <div className="p-4 text-sm font-medium text-foreground">
                    {row.feature}
                  </div>
                  <div className="p-4 text-sm text-success text-center flex items-center justify-center gap-2">
                    <Check className="h-4 w-4 shrink-0" />
                    <span className="font-mono text-xs">{row.lumina}</span>
                  </div>
                  <div className="p-4 text-sm text-muted-foreground text-center flex items-center justify-center gap-2">
                    <X className="h-4 w-4 shrink-0 text-muted-foreground/50" />
                    <span className="font-mono text-xs">{row.legacy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
