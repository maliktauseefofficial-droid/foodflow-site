"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BadgeCheck, MapPin, QrCode, Receipt, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { imageMap, processSteps } from "@/lib/site-data";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section ref={ref} className="relative min-h-[92vh] overflow-hidden bg-[#07070b]">
      <motion.div
        className="absolute inset-0 scale-105 bg-cover bg-center image-vignette"
        style={{ y, backgroundImage: `url(${imageMap.hero})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/88 via-[#0a0a0f]/72 to-black/95" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(251,191,36,.22),transparent_30%),radial-gradient(circle_at_78%_18%,rgba(16,185,129,.18),transparent_28%)]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0a0a0f] to-transparent" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto grid min-h-[92vh] w-full min-w-0 max-w-7xl items-center gap-12 overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.02fr_.98fr] lg:px-8"
      >
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 flex w-full max-w-[20.75rem] items-start gap-2 rounded-full border border-amber-300/25 bg-black/35 px-3 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-xl sm:inline-flex sm:w-auto sm:max-w-full"
          >
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span className="min-w-0 whitespace-normal break-words leading-5">
              <span className="sm:hidden">Toronto pilot for hospitality revenue</span>
              <span className="hidden sm:inline">Toronto-first pilot platform for restaurants, hotels, and food tourism</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[20.75rem] text-balance text-5xl font-semibold tracking-tight text-white sm:max-w-4xl sm:text-6xl lg:text-7xl"
          >
            Track every scan to revenue.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.66, delay: 0.2 }}
            className="mt-6 w-full max-w-[20.75rem] text-lg leading-8 text-white/68 sm:max-w-2xl"
          >
            FoodFlow AI turns QR menus into orders, reviews, attributed revenue, and proof-based commission reporting for modern hospitality operations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-8 flex w-full max-w-[20.75rem] flex-col gap-3 sm:w-auto sm:max-w-full sm:flex-row"
          >
            <Link
              href="/pilot"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-300 px-5 py-3 text-sm font-bold text-black shadow-[0_20px_60px_rgba(251,191,36,.26)] transition hover:bg-amber-200 sm:w-auto"
            >
              Apply Pilot <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboards"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.055] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.1] sm:w-auto"
            >
              View Dashboards
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
          >
            {[
              { label: "Monthly scans", value: 48200 },
              { label: "Revenue tracked", value: 184000, prefix: "$" },
              { label: "Reviews", value: 892 },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/[0.08] bg-white/[0.045] p-4 backdrop-blur-xl">
                <div className="text-xl font-bold text-amber-200">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix ?? ""} />
                </div>
                <div className="mt-1 text-xs text-white/42">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden min-h-[560px] lg:block"
        >
          <div className="absolute right-0 top-4 w-[540px] rounded-2xl premium-panel p-4 backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-white/34">Live Revenue Loop</p>
                <h2 className="mt-1 text-lg font-semibold text-white">Harbourfront pilot</h2>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-emerald-400/12 px-2.5 py-1 text-xs text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Live
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { icon: QrCode, label: "Scans", value: "248", color: "text-amber-200" },
                { icon: TrendingUp, label: "Orders", value: "84", color: "text-emerald-200" },
                { icon: Receipt, label: "Due", value: "$239", color: "text-violet-200" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="rounded-xl border border-white/[0.07] bg-black/20 p-3">
                  <Icon className={`h-4 w-4 ${color}`} />
                  <div className="mt-4 text-2xl font-bold text-white">{value}</div>
                  <div className="text-xs text-white/38">{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-amber-300/16 bg-amber-300/[0.06] p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 text-amber-200" />
                <div>
                  <p className="text-sm font-semibold text-white">AI recommendation</p>
                  <p className="mt-1 text-sm leading-6 text-white/56">
                    Bundle Mango Lassi with high-view dishes between 6 PM and 9 PM. Expected AOV lift: 18%.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-6 items-center gap-2">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.label} className="relative">
                    <div className="flex h-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.045]">
                      <Icon className="h-4 w-4 text-amber-200" />
                    </div>
                    <p className="mt-2 text-center text-[10px] text-white/42">{step.label}</p>
                    {index < processSteps.length - 1 && (
                      <div className="absolute left-[calc(100%-.25rem)] top-6 h-px w-3 bg-gradient-to-r from-amber-300/60 to-emerald-300/60" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 left-3 w-72 rounded-2xl premium-panel p-5 backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-300/16">
                <BadgeCheck className="h-5 w-5 text-emerald-200" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Attribution verified</p>
                <p className="text-xs text-white/42">Paid orders only. Refunds deducted.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
