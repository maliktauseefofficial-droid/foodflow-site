"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, QrCode, Hotel, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GradientButton from "@/components/ui/GradientButton";
import { testimonials } from "@/lib/mock-data";
import { staggerContainer, fadeUp } from "@/lib/animations";

const plans = [
  {
    title: "Pilot Restaurant",
    badge: "Most Popular",
    color: "#fbbf24",
    icon: QrCode,
    features: ["QR Smart Menu", "Owner Dashboard", "Review Automation", "Attribution Receipt", "30-day pilot free"],
    cta: "Apply for Pilot",
    desc: "Perfect for 1–5 location restaurants in high-traffic Toronto areas.",
  },
  {
    title: "Hotel Partner",
    badge: "Commission Tracked",
    color: "#10b981",
    icon: Hotel,
    features: ["Room QR Concierge", "Partner food routing", "Revenue split tracking", "Guest review automation", "Hotel admin dashboard"],
    cta: "Partner With Us",
    desc: "For hotels, resorts, and hospitality groups in Toronto and tourism corridors.",
  },
  {
    title: "Investor / Funding",
    badge: "AI Food-Tech",
    color: "#a78bfa",
    icon: TrendingUp,
    features: ["AI food-tech platform", "Toronto-first pilot", "Scalable tourism expansion", "Full attribution model", "Investor deck available"],
    cta: "Request Investor Deck",
    desc: "For investors, angels, VCs, and government funding institutions.",
  },
];

export default function PartnerCTA() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-[#0d0d15] to-[#0a0a0f] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-96 bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Pilot Program"
          title="Become a FoodFlow AI"
          titleHighlight="pilot partner."
          subtitle="We're looking for forward-thinking restaurants, hotels, and investors to prove the model in Toronto first."
          align="center"
          className="mb-14"
        />

        {/* Testimonials */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              className="glass rounded-2xl p-5 border border-white/[0.06]"
            >
              <div className="flex items-center gap-1 mb-3">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-white/65 leading-relaxed mb-4 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400/30 to-emerald-400/30 flex items-center justify-center text-xs font-bold text-white/80">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-xs font-semibold text-white/80">{t.name}</div>
                  <div className="text-[10px] text-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Partner cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="relative glass rounded-3xl p-7 border transition-all duration-300 overflow-hidden"
                style={{ borderColor: `${plan.color}25` }}
              >
                {/* Glow */}
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10"
                  style={{ background: plan.color }} />

                <div className="relative">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: `${plan.color}15` }}>
                      <Icon className="w-5 h-5" style={{ color: plan.color }} />
                    </div>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                      style={{ background: `${plan.color}15`, color: plan.color, border: `1px solid ${plan.color}25` }}>
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white/90 mb-2">{plan.title}</h3>
                  <p className="text-sm text-white/45 mb-5 leading-relaxed">{plan.desc}</p>

                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-white/60">
                        <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: `${plan.color}20` }}>
                          <div className="w-1.5 h-1.5 rounded-full" style={{ background: plan.color }} />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <GradientButton
                    variant={i === 0 ? "primary" : "outline"}
                    className="w-full justify-center"
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p className="text-white/40 text-sm mb-4">Have questions before applying?</p>
          <GradientButton variant="ghost" size="sm">
            Book a 30-min Strategy Call
            <ArrowRight className="w-4 h-4" />
          </GradientButton>
        </motion.div>
      </div>
    </section>
  );
}
