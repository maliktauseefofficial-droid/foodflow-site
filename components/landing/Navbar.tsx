"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { navLinks } from "@/lib/site-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/[0.07] bg-[#08080d]/88 backdrop-blur-2xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 via-amber-400 to-emerald-400 shadow-[0_0_26px_rgba(251,191,36,.24)]">
              <span className="text-sm font-black text-black">FF</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">FoodFlow AI</span>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.035] p-1 backdrop-blur-xl md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm text-white/58 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/login"
              className="px-3 py-1.5 text-sm text-white/62 transition-colors hover:text-white"
            >
              Sign In
            </Link>
            <Link
              href="/pilot"
              className="flex items-center gap-1.5 rounded-lg bg-amber-300 px-4 py-2 text-sm font-semibold text-black shadow-[0_10px_30px_rgba(251,191,36,.22)] transition-colors hover:bg-amber-200"
            >
              Apply Pilot <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-lg p-2 text-white/65 transition-colors hover:bg-white/5 hover:text-white md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/[0.07] bg-[#08080d]/96 backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-white/66 transition-all hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-white/15 px-4 py-2.5 text-center text-sm text-white/75"
                >
                  Sign In
                </Link>
                <Link
                  href="/pilot"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-amber-300 px-4 py-2.5 text-center text-sm font-semibold text-black"
                >
                  Apply Pilot
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
