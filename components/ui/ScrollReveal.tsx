"use client";

import { motion } from "framer-motion";
import type { Variants, TargetAndTransition } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  once?: boolean;
  as?: "div" | "section" | "article" | "li";
}

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ScrollReveal({
  children,
  variants = defaultVariants,
  className,
  delay = 0,
  once = true,
  as = "div",
}: ScrollRevealProps) {
  const visibleTransition: TargetAndTransition = {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  };

  const delayedVariants: Variants = delay
    ? {
        hidden: variants.hidden as TargetAndTransition,
        visible: visibleTransition,
      }
    : variants;

  const Component = motion[as];

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={delayedVariants}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
