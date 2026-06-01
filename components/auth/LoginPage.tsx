"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";
import RoleSelector from "@/components/auth/RoleSelector";
import { imageMap } from "@/lib/site-data";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("owner");
  const [remember, setRemember] = useState(true);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07070b] px-4 py-10">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center image-vignette"
        style={{ backgroundImage: `url(${imageMap.lounge})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/86 via-[#08080d]/76 to-black/94" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,rgba(251,191,36,.2),transparent_30%),radial-gradient(circle_at_78%_70%,rgba(16,185,129,.15),transparent_30%)]" />

      <div className="relative z-10 grid w-full max-w-6xl gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
        <section className="hidden min-h-[560px] lg:block">
          <Link href="/" className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-emerald-400">
              <span className="text-sm font-black text-black">FF</span>
            </div>
            <span className="text-xl font-bold text-white">FoodFlow AI</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <div className="mb-5 inline-flex rounded-full border border-amber-300/24 bg-black/28 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-amber-200">
              Secure role access
            </div>
            <h1 className="text-balance text-5xl font-semibold tracking-tight text-white">
              Operations, revenue, and audits in one protected workspace.
            </h1>
            <p className="mt-5 text-base leading-7 text-white/58">
              Sign in as FoodFlow admin, restaurant owner, kitchen staff, or hotel partner to see the right dashboard immediately.
            </p>
          </motion.div>

          <div className="relative mt-12 h-64">
            {[
              { label: "Attributed revenue", value: "$184k", icon: TrendingUp, x: "left-0 top-0", tone: "text-emerald-200" },
              { label: "Commission verified", value: "$12.9k", icon: ShieldCheck, x: "right-16 top-10", tone: "text-amber-200" },
              { label: "AI recommendations", value: "18", icon: Sparkles, x: "left-24 bottom-2", tone: "text-violet-200" },
            ].map(({ label, value, icon: Icon, x, tone }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + index * 0.1 }}
                className={`absolute ${x} w-56 rounded-2xl border border-white/[0.09] bg-white/[0.065] p-4 shadow-2xl backdrop-blur-2xl`}
              >
                <Icon className={`h-4 w-4 ${tone}`} />
                <p className="mt-5 text-2xl font-bold text-white">{value}</p>
                <p className="mt-1 text-xs text-white/42">{label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0b0b12]/82 shadow-[0_30px_100px_rgba(0,0,0,.5)] backdrop-blur-2xl"
        >
          <div className="border-b border-white/[0.07] px-7 py-6">
            <Link href="/" className="mb-6 flex items-center gap-2.5 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-300">
                <span className="text-xs font-black text-black">FF</span>
              </div>
              <span className="font-bold text-white">FoodFlow AI</span>
            </Link>
            <h2 className="text-2xl font-semibold tracking-tight text-white">Welcome back</h2>
            <p className="mt-2 text-sm leading-6 text-white/46">
              Choose your role and continue to the right workspace.
            </p>
          </div>

          <form className="space-y-5 px-7 py-6" onSubmit={(event) => event.preventDefault()}>
            <RoleSelector value={role} onChange={setRole} />

            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/42">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@restaurant.com"
                className="w-full rounded-xl border border-white/[0.09] bg-white/[0.055] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/24 focus:border-amber-300/50 focus:bg-white/[0.08]"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-semibold uppercase tracking-[0.18em] text-white/42">
                  Password
                </label>
                <a href="#" className="text-xs font-medium text-amber-200/80 hover:text-amber-100">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-white/[0.09] bg-white/[0.055] px-4 py-3 pr-11 text-sm text-white outline-none transition placeholder:text-white/24 focus:border-amber-300/50 focus:bg-white/[0.08]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/34 hover:bg-white/5 hover:text-white/70"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setRemember((value) => !value)}
                className="flex items-center gap-2 text-sm text-white/48"
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded border ${remember ? "border-amber-300 bg-amber-300" : "border-white/18"}`}>
                  {remember && <span className="h-2 w-2 rounded-sm bg-black" />}
                </span>
                Remember me
              </button>
              <div className="flex items-center gap-1.5 text-xs text-white/32">
                <Lock className="h-3.5 w-3.5" />
                Audit protected
              </div>
            </div>

            <Link
              href={role === "owner" ? "/dashboard/owner" : `/dashboard/${role}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-black shadow-[0_18px_50px_rgba(251,191,36,.24)] hover:bg-amber-200"
            >
              Continue to dashboard <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/dashboard"
              className="flex w-full items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white/78 hover:bg-white/[0.07]"
            >
              Enter operations workspace
            </Link>
          </form>

          <div className="border-t border-white/[0.07] px-7 py-5">
            <div className="grid grid-cols-3 gap-3 text-center text-[10px] uppercase tracking-[0.16em] text-white/28">
              <span>Role based</span>
              <span>Secure</span>
              <span>Auditable</span>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
