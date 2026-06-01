import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Plus, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { featuredMenuItems, imageMap } from "@/lib/site-data";

const filters = ["Featured", "Halal", "Vegetarian", "Room service", "Spicy", "Breakfast"];

export default function MenuExperiencePage() {
  return (
    <main className="bg-[#0a0a0f] text-white">
      <Navbar />
      <section className="relative overflow-hidden pt-28">
        <div className="absolute inset-0 bg-cover bg-center image-vignette" style={{ backgroundImage: `url(${imageMap.lounge})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#0a0a0f]/84 to-[#0a0a0f]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-white/58 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to FoodFlow AI
          </Link>
          <div className="mt-10 grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-200/80">Smart menu experience</p>
              <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                A premium QR menu that feels like hospitality, not a PDF.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/62">
                Beautiful dish cards, dietary filters, live availability, upsell suggestions, and order attribution built into every scan.
              </p>
            </div>
            <div className="rounded-3xl border border-white/[0.1] bg-white/[0.06] p-4 backdrop-blur-2xl">
              <div className="flex flex-wrap gap-2">
                <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-white/[0.09] bg-black/24 px-3 py-3 text-sm text-white/42">
                  <Search className="h-4 w-4" />
                  Search dishes, allergens, tags
                </div>
                <button className="inline-flex items-center gap-2 rounded-xl border border-white/[0.09] bg-black/24 px-4 py-3 text-sm font-semibold text-white/70">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </button>
              </div>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {filters.map((filter) => (
                  <button key={filter} className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.045] px-3 py-1.5 text-xs font-semibold text-white/62">
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredMenuItems.map((item) => (
            <article key={item.name} className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.045] shadow-[0_24px_80px_rgba(0,0,0,.24)]">
              <div className="relative h-72 overflow-hidden">
                <Image src={item.image} alt={item.name} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/10 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/46 px-3 py-1.5 text-xs font-semibold text-amber-100 backdrop-blur-xl">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI upsell ready
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <h2 className="text-2xl font-semibold text-white">{item.name}</h2>
                  <span className="rounded-full bg-amber-300 px-3 py-1.5 text-sm font-bold text-black">{item.price}</span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-6 text-white/56">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/[0.08] px-2.5 py-1 text-xs font-semibold text-white/54">{tag}</span>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-[1fr_auto] gap-3">
                  <button className="rounded-xl bg-amber-300 px-4 py-3 text-sm font-bold text-black">Add to order</button>
                  <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] text-white/72">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
