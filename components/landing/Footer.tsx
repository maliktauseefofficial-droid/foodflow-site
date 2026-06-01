import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { navLinks } from "@/lib/site-data";

const footerGroups = [
  { title: "Product", links: navLinks.slice(0, 3) },
  {
    title: "Company",
    links: [
      { label: "Toronto Pilot", href: "/pilot" },
      { label: "About", href: "/about" },
      { label: "Secure Login", href: "/login" },
    ],
  },
  {
    title: "Dashboards",
    links: [
      { label: "Owner", href: "/dashboard/owner" },
      { label: "Admin", href: "/dashboard/admin" },
      { label: "Kitchen", href: "/dashboard/kitchen" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#07070b]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 via-amber-400 to-emerald-400">
                <span className="text-sm font-black text-black">FF</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">FoodFlow AI</span>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-6 text-white/42">
              AI-powered food automation for restaurants, hotels, and tourism destinations. Built first for Toronto, designed for proof-based expansion.
            </p>
            <div className="mt-5 flex items-center gap-1.5 text-xs text-white/34">
              <MapPin className="h-3.5 w-3.5" />
              Toronto, Ontario, Canada
            </div>
          </div>
          <div className="rounded-2xl border border-amber-300/16 bg-amber-300/[0.055] p-6">
            <h2 className="text-xl font-semibold text-white">Ready to see the revenue loop?</h2>
            <p className="mt-2 text-sm leading-6 text-white/48">
              Apply for a controlled pilot or preview the role-based dashboard system.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/pilot" className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-300 px-4 py-2.5 text-sm font-bold text-black hover:bg-amber-200">
                Start pilot <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dashboards" className="inline-flex items-center justify-center rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/78 hover:bg-white/[0.06]">
                View dashboards
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/[0.07] pt-10 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/34">{group.title}</h3>
              <div className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <Link key={link.href} href={link.href} className="block text-sm text-white/45 hover:text-white/76">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-white/25 sm:flex-row">
          <p>Copyright 2026 FoodFlow AI. All rights reserved.</p>
          <p>QR menus, AI ordering, reviews, attribution, and transparent commission reports.</p>
        </div>
      </div>
    </footer>
  );
}
