"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { HERO_CONTENT } from "@/lib/constants";

interface LoadingSpinnerProps {
  text?: string;
  className?: string;
}

export function LoadingSpinner({
  text = HERO_CONTENT.loadingText,
  className,
}: LoadingSpinnerProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-4", className)}>
      {/* Animated Spinner */}
      <div className="relative h-16 w-16">
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
        
        {/* Spinning arc */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-accent"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        {/* Inner pulse */}
        <motion.div
          className="absolute inset-3 rounded-full bg-accent/20"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Center dot */}
        <motion.div
          className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-accent"
          animate={{
            scale: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
      
      {/* Loading text */}
      <motion.p
        className="text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {text}
      </motion.p>
      
      {/* Progress dots */}
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-accent"
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// Full screen loading overlay
export function LoadingOverlay({
  text,
  className,
}: LoadingSpinnerProps) {
  return (
    <motion.div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm",
        className
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <LoadingSpinner text={text} />
    </motion.div>
  );
}
