"use client";

import { motion } from "framer-motion";
import {
  QrCode, Bot, TrendingUp, LayoutDashboard, ChefHat, Star, Hotel, Layers, Shield, Receipt
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { modules } from "@/lib/mock-data";
import { staggerContainer, fadeUp } from "@/lib/animations";

const iconMap: Record<string, React.ElementType> = {
  QrCode, Bot, TrendingUp, LayoutDashboard, ChefHat, Star, Hotel, Layers, Shield, Receipt,
};

export default function ModuleCards() {
  return (
    <section className="py-24 lg:py-32 bg-[#0a0a0f] relative">
      {/* Background radial */}
      <div className="absolute inset-0 bg-radial-[ellipse_80%_50%_at_50%_0%] from-amber-950/20 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Platform Modules"
          title="Everything your operation needs,"
          titleHighlight="built as one."
          subtitle="Ten AI-powered modules that work together to automate your restaurant, hotel, or tourism food business."
          align="center"
          className="mb-16"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {modules.map((mod) => {
            const Icon = iconMap[mod.icon];
            return (
              <motion.div
                key={mod.id}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative glass rounded-2xl p-5 border border-white/[0.06] hover:border-white/15 cursor-pointer transition-all duration-300 overflow-hidden"
              >
                {/* Glow on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${mod.color}18 0%, transparent 70%)`,
                  }}
                />

                {/* Animated border glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    boxShadow: `inset 0 0 0 1px ${mod.color}30`,
                  }}
                />

                <div className="relative">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-200"
                    style={{
                      background: `${mod.color}18`,
                    }}
                  >
                    {Icon && <Icon className="w-5 h-5" style={{ color: mod.color }} />}
                  </div>

                  <h3 className="font-semibold text-white/90 text-sm leading-tight mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-white/45 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
