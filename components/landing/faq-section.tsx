"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionWrapper, SectionHeading } from "@/components/shared/section-wrapper";
import { FAQ_ITEMS } from "@/lib/constants";
import { fadeInUp } from "@/lib/animations";

export function FaqSection() {
  return (
    <SectionWrapper id="faq" stagger>
      <SectionHeading
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about Lumina coverage."
      />

      <motion.div variants={fadeInUp} className="mx-auto max-w-3xl">
        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-foreground hover:text-accent transition-colors">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </SectionWrapper>
  );
}
