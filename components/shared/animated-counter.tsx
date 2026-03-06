"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
  delay?: number;
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  className,
  duration = 1.5,
  delay = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const spring = useSpring(0, {
    stiffness: 50,
    damping: 30,
    duration: duration,
  });
  
  const display = useTransform(spring, (current) => {
    return Math.round(current);
  });

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => {
        spring.set(value);
      }, delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, value, spring, delay]);

  return (
    <span ref={ref} className={cn("font-mono tabular-nums", className)}>
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

// Variant for currency display
interface AnimatedPriceProps {
  value: number;
  className?: string;
  duration?: number;
}

export function AnimatedPrice({
  value,
  className,
  duration = 0.8,
}: AnimatedPriceProps) {
  const spring = useSpring(value, {
    stiffness: 100,
    damping: 30,
    duration: duration,
  });
  
  const display = useTransform(spring, (current) => {
    return Math.round(current);
  });

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return (
    <span className={cn("font-mono tabular-nums", className)}>
      $<motion.span>{display}</motion.span>
      <span className="text-muted-foreground">/mo</span>
    </span>
  );
}
