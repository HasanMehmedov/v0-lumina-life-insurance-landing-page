"use client";

import { TRUST_PARTNERS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface TrustMarqueeProps {
  className?: string;
}

export function TrustMarquee({ className }: TrustMarqueeProps) {
  // Duplicate the array for seamless infinite scroll
  const partners = [...TRUST_PARTNERS, ...TRUST_PARTNERS];

  return (
    <section className={cn("py-12 bg-secondary/50 overflow-hidden", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-center text-sm text-muted-foreground uppercase tracking-wider">
          Featured In
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary/50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary/50 to-transparent z-10" />

        {/* Scrolling content */}
        <div className="animate-marquee flex items-center gap-16">
          {partners.map((partner, index) => (
            <div
              key={`${partner}-${index}`}
              className="flex-shrink-0 text-2xl font-bold text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors whitespace-nowrap"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
