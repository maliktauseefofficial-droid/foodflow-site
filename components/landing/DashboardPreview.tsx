"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, CircleDollarSign, ClipboardList, QrCode, Star } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { dashboardTypes, kpiSets } from "@/lib/site-data";
import { revenueData, topDishes } from "@/lib/mock-data";

type DashboardId = keyof typeof kpiSets;

const toneMap: Record<string, string> = {
  amber: "text-amber-200 bg-amber-300/12 border-amber-300/18",
  emerald: "text-emerald-200 bg-emerald-300/12 border-emerald-300/18",
  rose: "text-rose-200 bg-rose-300/12 border-rose-300/18",
  violet: "text-violet-200 bg-violet-300/12 border-violet-300/18",
};

export default function DashboardPreview() {
  const [active, setActive] = useState<DashboardId>("owner");
  const activeType = dashboardTypes.find((type) => type.id === active) ?? dashboardTypes[0];

  return (
    <section className="relative overflow-hidden bg-[#0a0a0f] py-20 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,.12),transparent_34%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            badge="Dashboard System"
            title="Operational visibility for every role."
            subtitle="Premium role-based dashboards for owners, FoodFlow admins, kitchens, hotels, and revenue audits."
            align="left"
          />
          <Link href="/dashboards" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 hover:text-amber-100">
            Explore dashboards <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          {dashboardTypes.map((type) => {
            const Icon = type.icon;
            const isActive = type.id === active;
            return (
              <button
                key={type.id}
                onClick={() => setActive(type.id as DashboardId)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive ? "bg-amber-300 text-black" : "border border-white/[0.08] bg-white/[0.045] text-white/56 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {type.label}
              </button>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/[0.09] bg-[#101018] shadow-[0_30px_100px_rgba(0,0,0,.42)]">
          <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] bg-white/[0.035] px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/32">FoodFlow AI</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{activeType.title}</h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Live operations view
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
              className="p-5 lg:p-6"
            >
              <div className="grid gap-4 md:grid-cols-4">
                {kpiSets[active].map((kpi) => (
                  <div key={kpi.label} className={`rounded-2xl border p-4 ${toneMap[kpi.tone]}`}>
                    <p className="text-xs uppercase tracking-[0.18em] opacity-70">{kpi.label}</p>
                    <p className="mt-4 text-2xl font-bold text-white">{kpi.value}</p>
                    <p className="mt-1 text-xs opacity-75">{kpi.trend}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
                <div className="rounded-2xl border border-white/[0.07] bg-black/18 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold text-white/76">Revenue and orders</p>
                    <CircleDollarSign className="h-4 w-4 text-amber-200" />
                  </div>
                  <ResponsiveContainer width="100%" height={230}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.055)" />
                      <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,.38)", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "rgba(255,255,255,.32)", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: "#171722", border: "1px solid rgba(255,255,255,.1)", borderRadius: 10, color: "#fff" }} />
                      <Bar dataKey="orders" fill="#fbbf24" radius={[7, 7, 0, 0]} isAnimationActive={false} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4 rounded-2xl border border-white/[0.07] bg-black/18 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white/76">Operational signals</p>
                    <ClipboardList className="h-4 w-4 text-emerald-200" />
                  </div>
                  {topDishes.slice(0, 4).map((dish, index) => (
                    <div key={dish.name}>
                      <div className="mb-1 flex justify-between gap-3 text-xs">
                        <span className="truncate text-white/62">{dish.name}</span>
                        <span className="font-semibold text-amber-200">{dish.orders}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-300"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(34, 100 - index * 16)}%` }}
                          transition={{ duration: 0.6, delay: index * 0.08 }}
                        />
                      </div>
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-3">
                      <QrCode className="h-4 w-4 text-amber-200" />
                      <p className="mt-3 text-lg font-bold text-white">33.9%</p>
                      <p className="text-xs text-white/38">Order conversion</p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-3">
                      <Star className="h-4 w-4 text-violet-200" />
                      <p className="mt-3 text-lg font-bold text-white">4.8</p>
                      <p className="text-xs text-white/38">Avg rating</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
