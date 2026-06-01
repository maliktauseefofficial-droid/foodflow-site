"use client";

import { motion } from "framer-motion";
import { MapPin, Users, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { torontoLocations } from "@/lib/mock-data";
import { staggerContainer, fadeUp } from "@/lib/animations";

export default function TorontoPilotSection() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background — Toronto city feel */}
      <div className="absolute inset-0 img-placeholder-niagara" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/95 via-[#0a0a0f]/85 to-[#0a0a0f]/95" />

      {/* Subtle animated grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle, rgba(251,191,36,0.8) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Toronto Pilot Strategy"
          title="Built for Toronto's"
          titleHighlight="high-traffic food zones."
          subtitle="Start in downtown Toronto, prove revenue attribution with 1–3 restaurants, then expand into tourism-heavy food corridors."
          align="center"
          className="mb-14"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {torontoLocations.map((loc) => (
            <motion.div
              key={loc.name}
              variants={fadeUp}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group glass rounded-2xl p-5 border border-white/[0.06] hover:border-amber-400/25 transition-all duration-300 cursor-default"
            >
              <div className="text-2xl mb-3">{loc.emoji}</div>
              <div className="text-xs px-2 py-0.5 rounded-full inline-block mb-2"
                style={{ background: "rgba(251,191,36,0.1)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.2)" }}
              >
                {loc.category}
              </div>
              <div className="font-semibold text-white/90 text-sm mb-1">{loc.name}</div>
              <div className="text-xs text-white/40 flex items-center gap-1">
                <Users className="w-3 h-3" />
                {loc.description}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Strategy callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 glass rounded-2xl p-6 border border-amber-400/20 max-w-3xl mx-auto"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="font-semibold text-white/90 mb-2">Pilot Expansion Strategy</div>
              <div className="text-sm text-white/55 leading-relaxed space-y-1.5">
                <p><span className="text-amber-300">Phase 1:</span> 1–3 downtown Toronto restaurants in high-foot-traffic zones (CN Tower, Harbourfront)</p>
                <p><span className="text-amber-300">Phase 2:</span> Hotel room QR integration at 2–3 Toronto hotels</p>
                <p><span className="text-amber-300">Phase 3:</span> Tourism corridor expansion — Niagara Falls, Blue Mountain, Canada&apos;s Wonderland</p>
              </div>
              <button className="mt-4 flex items-center gap-1.5 text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors">
                Apply for Pilot Partner Program <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
