"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ConciergeBell, ExternalLink, Hotel, MapPin, Store } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AttributionReceipt from "@/components/landing/AttributionReceipt";
import BackgroundImageSection from "@/components/landing/BackgroundImageSection";
import DashboardPreview from "@/components/landing/DashboardPreview";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredMenuItems, imageMap, pilotStats, platformModules, processSteps } from "@/lib/site-data";

const painPoints = [
  "QR scans disappear into vanity metrics.",
  "Owners cannot prove which orders were influenced.",
  "Review requests arrive too late or not at all.",
  "Commissions are hard to audit across partners.",
];

export function ProblemSnapshot() {
  return (
    <section className="bg-[#0a0a0f] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[.86fr_1.14fr] lg:items-end">
          <SectionHeading
            badge="Core Problem"
            title="Owners do not need another app."
            titleHighlight="They need measurable revenue."
            subtitle="FoodFlow AI is designed around proof: what was scanned, what became an order, what was reviewed, and what revenue is commissionable."
            align="left"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {painPoints.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5"
              >
                <CheckCircle2 className="mb-5 h-5 w-5 text-amber-200" />
                <p className="text-sm leading-6 text-white/68">{point}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustedUseCases() {
  const cases = [
    { title: "Restaurants", icon: Store, text: "QR ordering, kitchen workflow, menu performance, reviews, and attributed revenue." },
    { title: "Hotels", icon: Hotel, text: "Room QR, breakfast pre-orders, guest requests, partner routing, and commission tracking." },
    { title: "Room service", icon: ConciergeBell, text: "Breakfast trays, snack orders, delivery status, staff assignment, and guest notes." },
    { title: "Food tourism", icon: MapPin, text: "Toronto, Niagara, and resort food trails tied back to measurable orders and reviews." },
  ];

  return (
    <section className="bg-[#0a0a0f] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-4">
          {cases.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 transition hover:-translate-y-1 hover:border-amber-300/24"
              >
                <Icon className="mb-8 h-5 w-5 text-amber-200" />
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/52">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SolutionProcess() {
  return (
    <BackgroundImageSection image={imageMap.restaurant} overlay="warm" className="py-20 lg:py-28">
      <SectionHeading
        badge="FoodFlow AI Solution"
        title="One operational loop."
        titleHighlight="From QR to proof."
        subtitle="A connected flow for restaurants, hotel rooms, tourism partners, kitchens, and platform admins."
        className="mb-12"
      />
      <div className="grid gap-3 md:grid-cols-6">
        {processSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="relative rounded-2xl border border-white/[0.1] bg-black/28 p-5 backdrop-blur-xl"
            >
              <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300/14">
                <Icon className="h-5 w-5 text-amber-200" />
              </div>
              <div className="text-sm font-semibold text-white">{step.label}</div>
              <div className="mt-2 text-xs leading-5 text-white/44">Measured and passed forward.</div>
              {index < processSteps.length - 1 && (
                <div className="absolute right-[-18px] top-1/2 z-10 hidden h-px w-9 bg-gradient-to-r from-amber-300/60 to-emerald-300/60 md:block" />
              )}
            </motion.div>
          );
        })}
      </div>
    </BackgroundImageSection>
  );
}

export function ModuleGrid() {
  return (
    <section className="bg-[#0a0a0f] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            badge="Platform Modules"
            title="A complete food automation stack."
            subtitle="Enough power for enterprise reporting, designed with the day-to-day constraints of restaurants and hotels."
            align="left"
          />
          <Link
            href="/platform"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 hover:text-amber-100"
          >
            Explore platform <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {platformModules.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-white/[0.08] bg-white/[0.045] p-6 transition hover:border-amber-300/25 hover:bg-white/[0.07]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300/12">
                    <Icon className="h-5 w-5 text-amber-200" />
                  </div>
                  <span className="rounded-full border border-white/[0.08] px-3 py-1 text-xs text-white/42">
                    {item.metric}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/55">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FeaturedMenu() {
  return (
    <section className="bg-[#0a0a0f] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            badge="Smart Menu Experience"
            title="Visual menus that sell, track, and upsell."
            subtitle="FoodFlow AI turns dishes into measurable product surfaces with images, dietary tags, live availability, and recommendation logic."
            align="left"
          />
          <Link href="/menu-experience" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 hover:text-amber-100">
            View menu experience <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredMenuItems.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.045] shadow-[0_24px_80px_rgba(0,0,0,.22)]"
            >
              <div className="relative h-56 overflow-hidden">
                <Image src={item.image} alt={item.name} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/8 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-black">{item.price}</div>
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/[0.08] bg-white/[0.045] px-2.5 py-1 text-[11px] font-semibold text-white/58">{tag}</span>
                  ))}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-white/52">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HospitalityVisuals() {
  const blocks = [
    {
      title: "Room service that feels concierge-grade.",
      text: "Guests scan from the room, pre-order breakfast, request delivery windows, and route partner restaurant orders through one hotel-controlled workflow.",
      image: imageMap.roomService,
      href: "/dashboard/hotel/room-service",
    },
    {
      title: "Kitchen operations built for real rush periods.",
      text: "A kitchen-friendly board gives staff urgency, modifiers, allergy escalation, prep timers, and order status without clutter.",
      image: imageMap.kitchen,
      href: "/dashboard/restaurant/kitchen",
    },
    {
      title: "Premium hospitality ambiance, measurable revenue.",
      text: "FoodFlow supports luxury lounges, waterfront restaurants, hotels, and tourism activations with proof-based attribution.",
      image: imageMap.lounge,
      href: "/solutions",
    },
  ];

  return (
    <section className="bg-[#0a0a0f] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
        {blocks.map((block, index) => (
          <motion.article
            key={block.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.045] lg:grid-cols-2"
          >
            <div className={`relative min-h-[320px] ${index % 2 ? "lg:order-2" : ""}`}>
              <Image src={block.image} alt={block.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-200/80">FoodFlow OS</p>
              <h3 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white">{block.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/56">{block.text}</p>
              <Link href={block.href} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-amber-200 hover:text-amber-100">
                Open workflow <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function PilotPreview() {
  return (
    <BackgroundImageSection image={imageMap.tourism} overlay="dark" className="py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_.92fr] lg:items-center">
        <div>
          <SectionHeading
            badge="Toronto Pilot"
            title="Built for high-intent food traffic."
            titleHighlight="Measured from day one."
            subtitle="Start with controlled partners near downtown Toronto, then expand into hotels, attractions, event corridors, Niagara, and Blue Mountain."
            align="left"
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/pilot" className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-300 px-5 py-3 text-sm font-bold text-black hover:bg-amber-200">
              Apply for pilot <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.055] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.1]">
              Company vision <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {pilotStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/[0.1] bg-black/30 p-5 backdrop-blur-xl">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-white/36">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </BackgroundImageSection>
  );
}

export function FinalCTA() {
  return (
    <section className="bg-[#0a0a0f] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-amber-300/16 bg-[radial-gradient(circle_at_20%_0%,rgba(251,191,36,.18),transparent_35%),linear-gradient(135deg,rgba(255,255,255,.07),rgba(255,255,255,.03))] p-8 shadow-[0_30px_100px_rgba(0,0,0,.36)] lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-200/80">FoodFlow AI</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Turn food traffic into auditable revenue.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/55">
              Restaurants, hotels, tourism partners, and investors can evaluate the same proof layer: scans, paid orders, reviews, revenue, refunds, and commission due.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/pilot" className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-300 px-5 py-3 text-sm font-bold text-black hover:bg-amber-200">
              Start pilot <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/login" className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.055] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.1]">
              Secure login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeSections() {
  return (
    <>
      <TrustedUseCases />
      <ProblemSnapshot />
      <SolutionProcess />
      <ModuleGrid />
      <FeaturedMenu />
      <HospitalityVisuals />
      <DashboardPreview />
      <AttributionReceipt />
      <PilotPreview />
      <FinalCTA />
    </>
  );
}
