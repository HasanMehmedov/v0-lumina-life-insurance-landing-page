"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { User, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionWrapper, SectionHeading } from "@/components/shared/section-wrapper";
import { TESTIMONIALS } from "@/lib/constants";
import { fadeInUp } from "@/lib/animations";

export function TestimonialsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.offsetWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <SectionWrapper className="bg-primary text-primary-foreground overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl text-pretty">
            Join thousands of families who've found peace of mind with Lumina.
          </p>
        </div>

        {/* Navigation Buttons - Desktop */}
        <div className="hidden md:flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Scroll left</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("right")}
            className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <ChevronRight className="h-5 w-5" />
            <span className="sr-only">Scroll right</span>
          </Button>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
        <div
          ref={scrollRef}
          className="snap-carousel flex gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-4"
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={fadeInUp}
              className="snap-carousel-item flex-shrink-0 w-[320px] sm:w-[400px]"
            >
              <Card className="h-full p-6 bg-primary-foreground/10 border-primary-foreground/20 backdrop-blur-sm">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-primary-foreground/90 leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10">
                    <User className="h-5 w-5 text-primary-foreground/70" />
                  </div>
                  <div>
                    <p className="font-medium text-primary-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-primary-foreground/60">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile Navigation Hint */}
      <p className="mt-6 text-center text-sm text-primary-foreground/50 md:hidden">
        Swipe to see more
      </p>
    </SectionWrapper>
  );
}
