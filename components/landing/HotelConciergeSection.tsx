"use client";

import { motion } from "framer-motion";
import { Hotel, QrCode, ArrowRight, DollarSign, Utensils, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  { icon: QrCode, label: "Guest scans room QR", color: "#fbbf24", desc: "No app, no login — just scan" },
  { icon: Utensils, label: "Smart menu appears", color: "#10b981", desc: "Hotel kitchen + partner restaurants" },
  { icon: ArrowRight, label: "Order is routed", color: "#a78bfa", desc: "To hotel kitchen or partner vendor" },
  { icon: DollarSign, label: "Hotel earns commission", color: "#fbbf24", desc: "Tracked per order, full audit" },
];

export default function HotelConciergeSection() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-[#0d0d15]">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Hotel room mockup */}
            <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] img-placeholder-hotel aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e]/60 via-transparent to-[#2e1a2e]/40" />

              {/* Floating room card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-6 left-6 glass rounded-2xl p-4 w-52 border border-white/10"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Hotel className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-medium text-white/80">Room 412 · QR Order</span>
                </div>
                <div className="text-xs text-white/50 mb-2">Breakfast Bundle</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-amber-400 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: "80%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, duration: 1 }}
                    />
                  </div>
                  <span className="text-xs text-amber-300 font-medium">$38</span>
                </div>
              </motion.div>

              {/* Commission card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-6 right-6 glass rounded-xl p-3 border border-emerald-400/20"
              >
                <div className="text-xs text-white/40 mb-1">Hotel Commission</div>
                <div className="text-lg font-bold text-emerald-300">$198</div>
                <div className="text-[10px] text-emerald-400/60">This month · 7% rate</div>
              </motion.div>

              {/* Stars */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-6 right-6 glass rounded-xl p-2.5 border border-amber-400/20 flex items-center gap-1.5"
              >
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right — copy */}
          <div>
            <SectionHeading
              badge="Hotel Food Concierge"
              title="Turn every room"
              titleHighlight="into a revenue stream."
              subtitle='Guests scan a room QR code and order breakfast, dinner, snacks, or partner restaurant meals — while the hotel earns tracked commission.'
              align="left"
              className="mb-8"
            />

            <div className="space-y-4">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${step.color}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: step.color }} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white/90">{step.label}</div>
                      <div className="text-xs text-white/45">{step.desc}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 p-4 rounded-xl border border-amber-400/20 bg-amber-400/5"
            >
              <p className="text-sm text-amber-300/80">
                &ldquo;Turn tourist traffic into measurable orders — without any extra staff or hardware.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
