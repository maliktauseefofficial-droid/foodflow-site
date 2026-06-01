"use client";

import { motion } from "framer-motion";
import { Lock, MessageSquare, Shield, EyeOff, AlertCircle, FileCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { trustBadges } from "@/lib/mock-data";
import { staggerContainer, fadeUp } from "@/lib/animations";

const iconMap: Record<string, React.ElementType> = {
  Lock, MessageSquare, Shield, EyeOff, AlertCircle, FileCheck,
};

export default function TrustSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#0a0a0f] relative">
      <div className="absolute inset-0 bg-radial-[ellipse_70%_40%_at_50%_100%] from-emerald-950/20 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="AI Safety & Trust"
          title="Designed for practical operations,"
          titleHighlight="not risky AI guesses."
          subtitle="FoodFlow AI prioritizes real restaurant safety, Canadian compliance, and human escalation at every step."
          align="center"
          className="mb-14"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {trustBadges.map((badge) => {
            const Icon = iconMap[badge.icon];
            return (
              <motion.div
                key={badge.title}
                variants={fadeUp}
                className="flex items-start gap-4 glass rounded-2xl p-5 border border-white/[0.06] hover:border-emerald-400/20 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
                  {Icon && <Icon className="w-4.5 h-4.5 text-emerald-400" />}
                </div>
                <div>
                  <div className="font-semibold text-white/90 text-sm mb-1">{badge.title}</div>
                  <div className="text-xs text-white/45 leading-relaxed">{badge.description}</div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom stripe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-white/30"
        >
          {["Stripe Payments", "PIPEDA-Aware", "CASL Compliant", "SOC 2 Ready", "No Biometrics"].map((item) => (
            <div key={item} className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
