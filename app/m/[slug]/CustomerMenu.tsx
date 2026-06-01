"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, Receipt, Send, Sparkles, Utensils } from "lucide-react";
import { apiPost } from "@/lib/api-client";
import { cn } from "@/lib/utils";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string | number;
  image_url: string | null;
  dietary_tags: string[];
  allergens: string[];
  spice_level: string;
  availability: boolean;
  bestseller: boolean;
  chef_pick: boolean;
};

type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

type MenuPayload = {
  org: { id: string; name: string; type: string; city: string };
  qr: { id: string; qr_slug: string; label: string; type: string; table_number?: string | null; room_number?: string | null };
  menu: { id: string; name: string; categories: MenuCategory[] };
};

type CartLine = {
  item: MenuItem;
  quantity: number;
};

function imagePath(source: string | null) {
  if (!source) return "/images/food/cozy_poutine_with_creamy_sauce.png";
  try {
    return new URL(source).pathname;
  } catch {
    return source;
  }
}

function money(value: number) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(value);
}

export default function CustomerMenu({
  qrSlug,
  initialSessionId,
  initialMenu,
}: {
  qrSlug: string;
  initialSessionId: string | null;
  initialMenu: MenuPayload;
}) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [sessionId] = useState(initialSessionId);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + Number(line.item.price) * line.quantity, 0);
  const tax = subtotal * 0.13;
  const total = subtotal + tax;

  const heroItem = useMemo(() => initialMenu.menu.categories.flatMap((category) => category.items).find((item) => item.bestseller || item.chef_pick), [initialMenu]);

  async function addItem(item: MenuItem) {
    setCart((current) => {
      const existing = current.find((line) => line.item.id === item.id);
      if (existing) {
        return current.map((line) => (line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line));
      }
      return [...current, { item, quantity: 1 }];
    });
    setStatus(`${item.name} added`);
    if (sessionId) {
      await apiPost("/api/events", {
        session_id: sessionId,
        qr_slug: qrSlug,
        event_type: "add_to_cart",
        menu_item_id: item.id,
        metadata: { item: item.name },
      }).catch(() => undefined);
    }
  }

  function updateQuantity(itemId: string, direction: 1 | -1) {
    setCart((current) =>
      current
        .map((line) => (line.item.id === itemId ? { ...line, quantity: line.quantity + direction } : line))
        .filter((line) => line.quantity > 0)
    );
  }

  async function submitOrder() {
    if (!cart.length) {
      setStatus("Add at least one item first.");
      return;
    }
    setIsSubmitting(true);
    setStatus("");
    try {
      const order = await apiPost<{ order_number: string }>("/api/orders", {
        session_id: sessionId,
        qr_slug: qrSlug,
        customer_name: customerName || "Guest",
        customer_phone: customerPhone || null,
        order_type: initialMenu.qr.type === "room" ? "room" : "table",
        items: cart.map((line) => ({ menu_item_id: line.item.id, quantity: line.quantity })),
      });
      setCart([]);
      setStatus(`Order ${order.order_number} sent to the kitchen.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Order failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#09090f] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src={imagePath(heroItem?.image_url ?? null)} alt="" fill priority sizes="100vw" className="object-cover opacity-44" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/72 via-[#09090f]/68 to-[#09090f]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(251,191,36,.28),transparent_28%)]" />
        </div>
        <div className="relative mx-auto flex min-h-[54vh] max-w-6xl flex-col justify-end px-4 pb-8 pt-16 sm:px-6 lg:px-8">
          <Link href="/" className="mb-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.12] bg-black/30 px-3 py-2 text-xs font-semibold text-white/66 backdrop-blur-xl">
            <Utensils className="h-4 w-4 text-amber-200" />
            FoodFlow AI
          </Link>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-200/90">{initialMenu.qr.label}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">{initialMenu.org.name}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/68">
            Browse the live smart menu, send orders directly to staff, and keep every scan tied to real revenue attribution.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_24rem] lg:px-8">
        <div className="space-y-5">
          {initialMenu.menu.categories.map((category) => (
            <section key={category.id} className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-4">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">{category.name}</h2>
                <span className="rounded-full border border-white/[0.1] px-3 py-1 text-xs text-white/44">{category.items.length} items</span>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {category.items.map((item) => (
                  <article key={item.id} className={cn("grid grid-cols-[6.5rem_1fr] gap-3 rounded-xl border border-white/[0.08] bg-black/20 p-3", !item.availability && "opacity-50")}>
                    <div className="relative h-28 overflow-hidden rounded-lg">
                      <Image src={imagePath(item.image_url)} alt={item.name} fill sizes="112px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-white">{item.name}</h3>
                        <span className="shrink-0 text-sm font-bold text-amber-200">{money(Number(item.price))}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm leading-5 text-white/50">{item.description}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {[...(item.bestseller ? ["Bestseller"] : []), ...(item.chef_pick ? ["Chef pick"] : []), ...item.dietary_tags.slice(0, 2)].map((tag) => (
                          <span key={tag} className="rounded-full border border-white/[0.08] px-2 py-0.5 text-[10px] font-semibold text-white/48">{tag}</span>
                        ))}
                      </div>
                      <button
                        type="button"
                        disabled={!item.availability}
                        onClick={() => void addItem(item)}
                        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-300 px-3 py-2 text-xs font-bold text-black hover:bg-amber-200 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/32"
                      >
                        <Plus className="h-4 w-4" />
                        Add
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-white/[0.1] bg-[#101018]/92 p-5 shadow-[0_24px_90px_rgba(0,0,0,.36)] lg:sticky lg:top-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/36">Current order</p>
              <h2 className="mt-1 text-xl font-semibold text-white">{cartCount} item{cartCount === 1 ? "" : "s"}</h2>
            </div>
            <Receipt className="h-5 w-5 text-amber-200" />
          </div>
          <div className="mt-5 space-y-3">
            {cart.length ? (
              cart.map((line) => (
                <div key={line.item.id} className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-white">{line.item.name}</p>
                    <p className="text-sm text-white/58">{money(Number(line.item.price) * line.quantity)}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button type="button" onClick={() => updateQuantity(line.item.id, -1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] text-white/70">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-white">{line.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(line.item.id, 1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] text-white/70">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-white/[0.12] p-5 text-sm leading-6 text-white/44">Add dishes from the menu to start an attributed order.</div>
            )}
          </div>
          <div className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-sm">
            <div className="flex justify-between text-white/52"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="flex justify-between text-white/52"><span>Tax</span><span>{money(tax)}</span></div>
            <div className="flex justify-between text-base font-bold text-white"><span>Total</span><span>{money(total)}</span></div>
          </div>
          <div className="mt-5 grid gap-2">
            <input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Name" className="rounded-xl border border-white/[0.1] bg-white/[0.055] px-4 py-3 text-sm text-white outline-none placeholder:text-white/28" />
            <input value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} placeholder="Phone" className="rounded-xl border border-white/[0.1] bg-white/[0.055] px-4 py-3 text-sm text-white outline-none placeholder:text-white/28" />
          </div>
          <button
            type="button"
            onClick={() => void submitOrder()}
            disabled={isSubmitting}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-black hover:bg-amber-200 disabled:cursor-wait disabled:bg-white/12 disabled:text-white/38"
          >
            {isSubmitting ? <Sparkles className="h-4 w-4 animate-pulse" /> : <Send className="h-4 w-4" />}
            Send order
          </button>
          {status && (
            <p className="mt-4 flex gap-2 rounded-xl border border-emerald-300/14 bg-emerald-300/[0.06] p-3 text-sm leading-6 text-emerald-100">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              {status}
            </p>
          )}
        </aside>
      </section>
    </main>
  );
}
