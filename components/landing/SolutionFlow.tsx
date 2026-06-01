"use client";

import { motion } from "framer-motion";
import {
  QrCode, Utensils, Bot, ShoppingCart, ChefHat, CreditCard, Star, Receipt, ArrowRight
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { solutionSteps } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  QrCode, Utensils, Bot, ShoppingCart, ChefHat, CreditCard, Star, Receipt,
};

export default function SolutionFlow() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-gradient-to-b from-[#0d0d15] to-[#0a0a0f]">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-64 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="The Solution"
          title="FoodFlow AI connects"
          titleHighlight="the entire food journey."
          subtitle="From first QR scan to final attribution receipt — every step is tracked, measurable, and transparent."
          align="center"
          className="mb-16"
        />

        {/* Desktop flow */}
        <div className="hidden lg:flex items-center justify-between gap-2 relative">
          {/* Connection line */}
          <motion.div
            className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-amber-400/20 via-emerald-400/40 to-amber-400/20"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {solutionSteps.map((step, i) => {
            const Icon = iconMap[step.icon];
            return (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center gap-3 z-10"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-200"
                  style={{
                    background: `${step.color}15`,
                    borderColor: `${step.color}30`,
                    boxShadow: `0 0 20px ${step.color}10`,
                  }}
                >
                  {Icon && <Icon className="w-6 h-6" style={{ color: step.color }} />}
                </motion.div>
                <span className="text-xs font-medium text-white/60 text-center whitespace-nowrap">
                  {step.label}
                </span>
                {i < solutionSteps.length - 1 && (
                  <ArrowRight
                    className="absolute -right-4 top-4 w-4 h-4 text-white/20"
                    aria-hidden
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile flow — vertical */}
        <div className="lg:hidden grid grid-cols-2 gap-4">
          {solutionSteps.map((step, i) => {
            const Icon = iconMap[step.icon];
            return (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-white/[0.06] glass"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${step.color}15` }}
                >
                  {Icon && <Icon className="w-5 h-5" style={{ color: step.color }} />}
                </div>
                <span className="text-xs text-white/60 text-center">{step.label}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Value props */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { label: "Track every scan to revenue.", color: "#fbbf24" },
            { label: "Give restaurant owners proof, not promises.", color: "#10b981" },
            { label: "Built for real restaurant operations.", color: "#a78bfa" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 p-4 rounded-xl border border-white/[0.06] glass"
            >
              <div className="w-1 h-8 rounded-full shrink-0" style={{ background: item.color }} />
              <p className="text-sm font-medium text-white/70">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
