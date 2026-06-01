"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  amplitude?: number;
}

export default function FloatingCard({
  children,
  className,
  delay = 0,
  amplitude = 8,
}: FloatingCardProps) {
  return (
    <motion.div
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={cn(
        "glass rounded-2xl p-4 shadow-2xl",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
