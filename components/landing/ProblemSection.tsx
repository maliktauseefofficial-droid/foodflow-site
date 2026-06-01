"use client";

import { motion } from "framer-motion";
import {
  ScanLine, FileX, StarOff, BarChart2, AlertTriangle, DollarSign
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { problems } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  ScanLine, FileX, StarOff, BarChart2, AlertTriangle, DollarSign,
};

export default function ProblemSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#0d0d15] relative overflow-hidden">
      {/* Subtle background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="The Problem"
          title="Restaurants don't need"
          titleHighlight="another app."
          subtitle="They need measurable revenue. Here's what's broken right now."
          align="center"
          className="mb-16"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {problems.map((problem, i) => {
            const Icon = iconMap[problem.icon];
            return (
              <motion.div
                key={problem.title}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative glass rounded-2xl p-6 border border-white/[0.06] hover:border-rose-400/30 transition-all duration-300"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rose-500/0 to-rose-500/0 group-hover:from-rose-500/5 group-hover:to-transparent transition-all duration-300" />

                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/15 flex items-center justify-center mb-4 group-hover:bg-rose-500/25 transition-colors duration-200">
                    {Icon && <Icon className="w-5 h-5 text-rose-400" />}
                  </div>
                  <h3 className="font-semibold text-white/90 mb-2 leading-tight">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {problem.description}
                  </p>
                </div>

                <div className="absolute top-4 right-4 text-white/10 font-mono text-xs">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom hook */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 text-center"
        >
          <p className="text-lg text-amber-300/80 font-medium italic">
            &ldquo;FoodFlow AI solves each of these — with one platform, one receipt, and zero trust issues.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
