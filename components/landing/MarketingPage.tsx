import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import BackgroundImageSection from "@/components/landing/BackgroundImageSection";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import SectionHeading from "@/components/ui/SectionHeading";
import { dashboardTypes, imageMap, platformModules, solutionCards } from "@/lib/site-data";

interface MarketingHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  cta?: { label: string; href: string };
}

export function MarketingHero({ badge, title, subtitle, image, cta }: MarketingHeroProps) {
  return (
    <BackgroundImageSection image={image} overlay="dashboard" className="pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="max-w-3xl">
        <div className="mb-5 inline-flex rounded-full border border-amber-300/25 bg-black/30 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-amber-200">
          {badge}
        </div>
        <h1 className="text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/66">{subtitle}</p>
        {cta && (
          <Link
            href={cta.href}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-amber-300 px-5 py-3 text-sm font-bold text-black hover:bg-amber-200"
          >
            {cta.label} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </BackgroundImageSection>
  );
}

export function PlatformRoute() {
  return (
    <main>
      <Navbar />
      <MarketingHero
        badge="Platform"
        title="A connected operating system for food revenue."
        subtitle="QR menus, AI assistance, kitchen workflow, review automation, attribution, hotel concierge, and admin controls in one premium platform."
        image={imageMap.restaurant}
        cta={{ label: "View dashboard system", href: "/dashboards" }}
      />
      <section className="bg-[#0a0a0f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Product Architecture"
            title="Each module is useful alone."
            titleHighlight="Together, they create proof."
            subtitle="FoodFlow AI is structured around real operational surfaces, not generic landing-page features."
            className="mb-14"
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {platformModules.map((module, index) => {
              const Icon = module.icon;
              return (
                <article
                  key={module.title}
                  className="grid gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.045] p-6 md:grid-cols-[auto_1fr] md:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-300/12">
                    <Icon className="h-5 w-5 text-amber-200" />
                  </div>
                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/34">
                      Module {String(index + 1).padStart(2, "0")}
                    </div>
                    <h2 className="text-xl font-semibold text-white">{module.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-white/55">{module.description}</p>
                    <p className="mt-5 text-sm font-semibold text-amber-200">{module.metric}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function SolutionsRoute() {
  return (
    <main>
      <Navbar />
      <MarketingHero
        badge="Solutions"
        title="Purpose-built flows for restaurants, hotels, tourism, and operators."
        subtitle="Each audience gets a clear value story: pain point, automation path, and business outcome."
        image={imageMap.tourism}
      />
      <section className="bg-[#0a0a0f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {solutionCards.map((solution) => {
              const Icon = solution.icon;
              return (
                <article
                  key={solution.title}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.045]"
                >
                  <div
                    className="h-56 bg-cover bg-center"
                    style={{
                      backgroundImage: `linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.72)),url(${solution.image})`,
                    }}
                  />
                  <div className="p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300/12">
                        <Icon className="h-5 w-5 text-amber-200" />
                      </div>
                      <Link href={solution.href} className="text-sm font-semibold text-amber-200 hover:text-amber-100">
                        Preview
                      </Link>
                    </div>
                    <h2 className="text-2xl font-semibold text-white">{solution.title}</h2>
                    <div className="mt-5 space-y-4">
                      {[
                        ["Pain point", solution.pain],
                        ["FoodFlow helps", solution.help],
                        ["Outcome", solution.outcome],
                      ].map(([label, text]) => (
                        <div key={label}>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/32">{label}</p>
                          <p className="mt-1 text-sm leading-6 text-white/58">{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function DashboardsRoute() {
  return (
    <main>
      <Navbar />
      <MarketingHero
        badge="Dashboards"
        title="Premium operating views for every role."
        subtitle="Owner, admin, kitchen, hotel, and audit dashboards show the metrics that matter without burying operators in noise."
        image={imageMap.dashboard}
        cta={{ label: "Open app dashboard", href: "/dashboard" }}
      />
      <section className="bg-[#0a0a0f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {dashboardTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Link
                  key={type.id}
                  href={`/dashboard/${type.id}`}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 transition hover:-translate-y-1 hover:border-amber-300/25 hover:bg-white/[0.07]"
                >
                  <Icon className="h-5 w-5 text-amber-200" />
                  <h2 className="mt-8 text-lg font-semibold text-white">{type.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-white/48">
                    Realistic KPIs, charts, workflow tables, status chips, and role-specific action panels.
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function PilotRoute() {
  const zones = ["CN Tower", "Harbourfront", "Rogers Centre", "Ripley's Aquarium", "Niagara Falls", "Blue Mountain"];

  return (
    <main>
      <Navbar />
      <MarketingHero
        badge="Toronto Pilot"
        title="A controlled pilot for restaurants with measurable foot-traffic potential."
        subtitle="Start narrow, prove attribution, refine operations, then scale across hotel and tourism corridors."
        image={imageMap.tourism}
        cta={{ label: "Request pilot access", href: "/login" }}
      />
      <section className="bg-[#0a0a0f] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <SectionHeading
            badge="Pilot Design"
            title="Small enough to control."
            titleHighlight="Serious enough to prove."
            subtitle="The first phase focuses on one to three partners, clean instrumentation, weekly reporting, and owner-facing attribution receipts."
            align="left"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {zones.map((zone) => (
              <div key={zone} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.045] p-4">
                <CheckCircle2 className="h-4 w-4 text-emerald-200" />
                <span className="text-sm text-white/68">{zone}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function AboutRoute() {
  return (
    <main>
      <Navbar />
      <MarketingHero
        badge="About"
        title="FoodFlow AI is built for proof-first hospitality automation."
        subtitle="The vision is simple: help real food businesses convert local demand into measurable orders, reviews, and transparent revenue sharing."
        image={imageMap.hero}
      />
      <section className="premium-light py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">Company Vision</p>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-[#17130d]">
            Restaurants should not have to guess which digital tools actually make money.
          </h2>
          <div className="mt-8 grid gap-6 text-base leading-8 text-[#3b3122] md:grid-cols-2">
            <p>
              FoodFlow AI brings ordering, AI assistance, review generation, kitchen visibility, and attribution into one operational layer.
            </p>
            <p>
              The platform starts in Toronto because dense food, hotel, event, and tourism corridors create the perfect environment to prove scan-to-revenue automation.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
