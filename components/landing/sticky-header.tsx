"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface StickyHeaderProps {
  isVisible: boolean;
  onCtaClick: () => void;
}

export function StickyHeader({ isVisible, onCtaClick }: StickyHeaderProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={cn(
            "fixed top-0 left-0 right-0 z-50",
            "border-b border-border/50 bg-background/95 backdrop-blur-md",
            "shadow-sm"
          )}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Logo */}
              <a href="#" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Shield className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">
                  {SITE_CONFIG.name}
                </span>
              </a>

              {/* Navigation - Hidden on mobile */}
              <nav className="hidden md:flex items-center gap-8">
                <a
                  href="#how-it-works"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  How It Works
                </a>
                <a
                  href="#stories"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Stories
                </a>
                <a
                  href="#faq"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  FAQ
                </a>
              </nav>

              {/* CTA Button */}
              <Button
                onClick={onCtaClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Get Started
              </Button>
            </div>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
