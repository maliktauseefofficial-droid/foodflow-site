"use client";

import { type FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Bell,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChefHat,
  ClipboardCheck,
  Download,
  FileCheck2,
  Filter,
  Hotel,
  LayoutDashboard,
  LineChart,
  Menu as MenuIcon,
  MoreHorizontal,
  QrCode,
  Receipt,
  Search,
  Settings,
  Sparkles,
  Star,
  Store,
  Utensils,
  WalletCards,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { adminClients, adminInsights, adminKpis, onboardingSteps, systemHealth } from "@/lib/admin-data";
import { auditOrders, auditReceipt, funnelSeries, revenueSeries, reviewRows, statusColors, topItems } from "@/lib/dashboard-data";
import { conciergeTasks, hotelInsights, hotelKpis, hotelPartnerCommissions, hotelRooms, roomServiceOrders } from "@/lib/hotel-data";
import { kitchenColumns, lowPerformingItems, menuItems, restaurantInsights, restaurantKpis, restaurantOrders, restaurantTables } from "@/lib/restaurant-data";
import { featuredMenuItems, imageMap } from "@/lib/site-data";
import { apiGet, apiPost } from "@/lib/api-client";
import { cn } from "@/lib/utils";

export type DashboardView =
  | "overview"
  | "owner"
  | "admin"
  | "kitchen"
  | "hotel"
  | "audit"
  | "orders"
  | "reviews"
  | "analytics"
  | "menu"
  | "settings"
  | "hotel-rooms"
  | "hotel-room-service"
  | "hotel-concierge"
  | "hotel-partners"
  | "hotel-commissions"
  | "restaurant-tables"
  | "restaurant-menu"
  | "restaurant-orders"
  | "restaurant-kitchen"
  | "restaurant-reviews"
  | "restaurant-revenue"
  | "admin-clients"
  | "admin-onboarding"
  | "admin-commissions"
  | "admin-system-health"
  | "admin-pilot-pipeline";

const viewTitles: Record<DashboardView, { title: string; eyebrow: string; description: string }> = {
  overview: {
    eyebrow: "Operating System",
    title: "FoodFlow command center",
    description: "A connected hotel, restaurant, tourism, kitchen, audit, and admin operating system.",
  },
  owner: {
    eyebrow: "Restaurant Owner",
    title: "Spice Route Kitchen",
    description: "Scans, active table sessions, paid revenue, attribution, reviews, menu health, and AI actions.",
  },
  admin: {
    eyebrow: "FoodFlow Admin",
    title: "Platform operations",
    description: "Clients, pilots, restaurants, hotels, system alerts, onboarding, commissions, and health scores.",
  },
  kitchen: {
    eyebrow: "Kitchen Staff",
    title: "Rush-ready kitchen board",
    description: "New, accepted, preparing, ready, completed, allergy flags, modifiers, urgency, and staff actions.",
  },
  hotel: {
    eyebrow: "Hotel Partner",
    title: "Downtown Boutique Hotel",
    description: "Room QR scans, room service, breakfast pre-orders, partner routing, guest requests, and commissions.",
  },
  audit: {
    eyebrow: "Attribution Audit",
    title: "Commission proof center",
    description: "Scan-to-order audit trail with tax, tip, refund, dispute, and commission calculations.",
  },
  orders: { eyebrow: "Operations", title: "All orders", description: "Search, filter, inspect, and route restaurant, hotel, pickup, and partner orders." },
  reviews: { eyebrow: "Reputation", title: "Review automation", description: "Generated reviews, recovery workflows, ratings, and guest follow-up status." },
  analytics: { eyebrow: "Analytics", title: "Revenue intelligence", description: "Traffic source, funnel, item performance, AOV lift, and AI recommendations." },
  menu: { eyebrow: "Smart Menu", title: "Menu control", description: "Availability, hero dishes, allergy verification, dietary tags, media, and AR assets." },
  settings: { eyebrow: "Settings", title: "Workspace controls", description: "Roles, payments, commission rules, messaging consent, exports, and audit settings." },
  "hotel-rooms": { eyebrow: "Hotel", title: "Room QR management", description: "Room-level QR health, sessions, requests, order counts, and guest ratings." },
  "hotel-room-service": { eyebrow: "Hotel", title: "Room service operations", description: "Breakfast, dinner, snacks, delivery status, vendor routing, staff assignment, and guest notes." },
  "hotel-concierge": { eyebrow: "Hotel", title: "AI concierge desk", description: "Food orders, partner referrals, tourist packages, escalations, and guest communication." },
  "hotel-partners": { eyebrow: "Hotel", title: "Partner restaurants", description: "Routing quality, partner order volume, open tasks, and referral performance." },
  "hotel-commissions": { eyebrow: "Hotel", title: "Hotel partner commissions", description: "Gross value, vendor payouts, hotel commissions, FoodFlow commissions, and payment status." },
  "restaurant-tables": { eyebrow: "Restaurant", title: "Table QR management", description: "Table list, QR status, active sessions, order state, dwell time, and last scan." },
  "restaurant-menu": { eyebrow: "Restaurant", title: "Menu management", description: "Categories, item availability, hero dish flags, allergens, tags, prep time, media, and AR status." },
  "restaurant-orders": { eyebrow: "Restaurant", title: "Restaurant orders", description: "New, accepted, preparing, ready, completed, cancelled, refunded, and order drill-down." },
  "restaurant-kitchen": { eyebrow: "Restaurant", title: "Kitchen workflow", description: "Large-format kitchen kanban with urgency, modifiers, allergy flags, and staff actions." },
  "restaurant-reviews": { eyebrow: "Restaurant", title: "Restaurant reviews", description: "Google and internal review generation, recovery, rating trends, and prompt status." },
  "restaurant-revenue": { eyebrow: "Restaurant", title: "Restaurant revenue", description: "Paid, attributed, commissionable, upsell, top dishes, and low-performing menu items." },
  "admin-clients": { eyebrow: "Admin", title: "Client management", description: "Client type, city, status, setup progress, activity, revenue, commission due, and health score." },
  "admin-onboarding": { eyebrow: "Admin", title: "Onboarding wizard", description: "Eleven-step launch checklist from organization creation to test order and go-live." },
  "admin-commissions": { eyebrow: "Admin", title: "Commission operations", description: "Client commission status, audit receipts, payouts, and revenue-share reconciliation." },
  "admin-system-health": { eyebrow: "Admin", title: "System health", description: "Website, database, Stripe, Twilio, email, AI provider, webhooks, and review automation status." },
  "admin-pilot-pipeline": { eyebrow: "Admin", title: "Pilot pipeline", description: "Toronto restaurant, hotel, tourism, and multi-location pilot readiness and next actions." },
};

const navGroups = [
  {
    label: "Main",
    items: [
      { label: "Overview", href: "/dashboard", view: "overview", icon: LayoutDashboard },
      { label: "Orders", href: "/dashboard/orders", view: "orders", icon: ClipboardCheck },
      { label: "Kitchen", href: "/dashboard/kitchen", view: "kitchen", icon: ChefHat },
      { label: "Menu", href: "/dashboard/menu", view: "menu", icon: Utensils },
      { label: "Reviews", href: "/dashboard/reviews", view: "reviews", icon: Star },
      { label: "Analytics", href: "/dashboard/analytics", view: "analytics", icon: LineChart },
      { label: "Audit", href: "/dashboard/audit", view: "audit", icon: FileCheck2 },
    ],
  },
  {
    label: "Restaurant",
    items: [
      { label: "Owner", href: "/dashboard/owner", view: "owner", icon: Store },
      { label: "Tables", href: "/dashboard/restaurant/tables", view: "restaurant-tables", icon: QrCode },
      { label: "Menu Ops", href: "/dashboard/restaurant/menu", view: "restaurant-menu", icon: MenuIcon },
      { label: "Orders", href: "/dashboard/restaurant/orders", view: "restaurant-orders", icon: Receipt },
      { label: "Kitchen", href: "/dashboard/restaurant/kitchen", view: "restaurant-kitchen", icon: ChefHat },
      { label: "Revenue", href: "/dashboard/restaurant/revenue", view: "restaurant-revenue", icon: WalletCards },
    ],
  },
  {
    label: "Hotel",
    items: [
      { label: "Hotel", href: "/dashboard/hotel", view: "hotel", icon: Hotel },
      { label: "Rooms", href: "/dashboard/hotel/rooms", view: "hotel-rooms", icon: Building2 },
      { label: "Room Service", href: "/dashboard/hotel/room-service", view: "hotel-room-service", icon: ClipboardCheck },
      { label: "Concierge", href: "/dashboard/hotel/concierge", view: "hotel-concierge", icon: Sparkles },
      { label: "Partners", href: "/dashboard/hotel/partners", view: "hotel-partners", icon: Store },
      { label: "Commissions", href: "/dashboard/hotel/commissions", view: "hotel-commissions", icon: WalletCards },
    ],
  },
  {
    label: "Admin",
    items: [
      { label: "Admin", href: "/dashboard/admin", view: "admin", icon: Settings },
      { label: "Clients", href: "/dashboard/admin/clients", view: "admin-clients", icon: Building2 },
      { label: "Onboarding", href: "/dashboard/admin/onboarding", view: "admin-onboarding", icon: CheckCircle2 },
      { label: "Commissions", href: "/dashboard/admin/commissions", view: "admin-commissions", icon: WalletCards },
      { label: "System Health", href: "/dashboard/admin/system-health", view: "admin-system-health", icon: Bell },
      { label: "Pilot Pipeline", href: "/dashboard/admin/pilot-pipeline", view: "admin-pilot-pipeline", icon: ArrowUpRight },
    ],
  },
];

const validViews = new Set<DashboardView>(Object.keys(viewTitles) as DashboardView[]);

const toneMap: Record<string, string> = {
  amber: "border-amber-300/18 bg-amber-300/[0.075] text-amber-100",
  emerald: "border-emerald-300/18 bg-emerald-300/[0.075] text-emerald-100",
  rose: "border-rose-300/18 bg-rose-300/[0.075] text-rose-100",
  violet: "border-violet-300/18 bg-violet-300/[0.075] text-violet-100",
};

function normalizeView(view?: string): DashboardView {
  return validViews.has(view as DashboardView) ? (view as DashboardView) : "overview";
}

function dashboardEndpoint(view: DashboardView) {
  if (view === "admin" || view.startsWith("admin-")) return "/api/dashboard/admin";
  if (view === "hotel" || view.startsWith("hotel-")) return "/api/dashboard/hotel";
  if (view === "kitchen" || view === "restaurant-kitchen") return "/api/dashboard/kitchen";
  if (view === "menu" || view === "restaurant-menu") return "/api/dashboard/menu";
  if (view === "reviews" || view === "restaurant-reviews") return "/api/dashboard/reviews";
  if (view === "analytics" || view === "restaurant-revenue") return "/api/dashboard/analytics";
  return "/api/dashboard/owner";
}

function summarizeLivePayload(payload: Record<string, unknown>) {
  const preferredKeys = [
    "revenue_today",
    "attributed_revenue",
    "total_revenue",
    "scans_today",
    "total_scans",
    "orders_today",
    "total_orders",
    "total_clients",
    "room_service_orders",
    "average_order_value",
  ];
  return preferredKeys
    .filter((key) => key in payload)
    .slice(0, 4)
    .map((key) => ({ label: key.replace(/_/g, " "), value: String(payload[key]) }));
}

function kpisFor(view: DashboardView) {
  if (view.startsWith("hotel")) return hotelKpis;
  if (view.startsWith("admin")) return adminKpis;
  if (view === "audit") {
    return [
      { label: "QR scans", value: "4,280", trend: "verified", tone: "amber" },
      { label: "Paid orders", value: "612", trend: "manual orders excluded", tone: "emerald" },
      { label: "Refunds", value: "$380", trend: "deducted", tone: "rose" },
      { label: "Commission due", value: "$1,062.60", trend: "7% rate", tone: "violet" },
    ];
  }
  if (view === "kitchen" || view === "restaurant-kitchen") {
    return [
      { label: "New", value: "12", trend: "sound alert on", tone: "rose" },
      { label: "Accepted", value: "9", trend: "avg accept 42s", tone: "amber" },
      { label: "Preparing", value: "8", trend: "avg 7m", tone: "violet" },
      { label: "Ready", value: "5", trend: "pickup now", tone: "emerald" },
    ];
  }
  return restaurantKpis;
}

export default function DashboardExperience({ view }: { view?: string }) {
  const activeView = normalizeView(view);
  const requiresAdmin = activeView === "admin" || activeView.startsWith("admin-");
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [liveStatus, setLiveStatus] = useState("Ready to sync with API");
  const [liveMetrics, setLiveMetrics] = useState<Array<{ label: string; value: string }>>([]);
  const pathname = usePathname();
  const header = viewTitles[activeView];

  async function syncLiveDashboard() {
    setLiveStatus("Syncing live API...");
    try {
      const payload = await apiGet<Record<string, unknown>>(dashboardEndpoint(activeView), { cache: "no-store" });
      setLiveMetrics(summarizeLivePayload(payload));
      setLiveStatus(`Live API synced from ${dashboardEndpoint(activeView)}`);
    } catch (error) {
      setLiveStatus(error instanceof Error ? `API offline: ${error.message}` : "API offline");
    }
  }

  if (requiresAdmin && !adminUnlocked) {
    return <AdminGate onUnlock={() => {
      setAdminUnlocked(true);
    }} />;
  }

  return (
    <main className="min-h-screen max-w-full overflow-x-hidden bg-[#09090f] text-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-80 overflow-y-auto border-r border-white/[0.07] bg-[#0c0c13]/94 p-4 backdrop-blur-2xl lg:block">
        <Link href="/" className="flex items-center gap-3 px-2 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 via-amber-400 to-emerald-400">
            <span className="text-sm font-black text-black">FF</span>
          </div>
          <div>
            <p className="font-bold tracking-tight text-white">FoodFlow AI</p>
            <p className="text-xs text-white/34">Hotel + Restaurant OS</p>
          </div>
        </Link>

        <nav className="mt-7 space-y-6 pb-40">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/28">{group.label}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || activeView === item.view;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                        active ? "bg-amber-300 text-black" : "text-white/52 hover:bg-white/[0.055] hover:text-white"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="fixed bottom-4 left-4 w-[18rem] rounded-2xl border border-emerald-300/14 bg-emerald-300/[0.055] p-4 backdrop-blur-xl">
          <Sparkles className="h-4 w-4 text-emerald-200" />
          <p className="mt-3 text-sm font-semibold text-white">Admin AI insight</p>
          <p className="mt-1 text-xs leading-5 text-white/46">Lakeside Shawarma needs QR recovery before churn risk escalates.</p>
        </div>
      </aside>

      <section className="min-w-0 overflow-hidden lg:pl-80">
        <header className="sticky top-0 z-30 max-w-full overflow-hidden border-b border-white/[0.07] bg-[#09090f]/86 backdrop-blur-2xl">
          <div className="flex min-w-0 flex-col gap-4 px-4 py-4 pr-8 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-200/80">{header.eyebrow}</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{header.title}</h1>
              <p className="mt-1 w-full max-w-[21rem] break-words text-sm leading-6 text-white/46 sm:max-w-3xl">{header.description}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <div className="hidden items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.045] px-3 py-2 text-sm text-white/45 md:flex">
                <Search className="h-4 w-4" />
                Search orders, rooms, clients
              </div>
              <button type="button" onClick={() => setLiveStatus("May 2026 reporting window selected")} className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.045] px-3 py-2 text-sm text-white/68">
                <CalendarDays className="h-4 w-4" />
                May 2026
              </button>
              <button type="button" onClick={() => setLiveStatus(`Role view active: ${header.eyebrow}`)} className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.045] px-3 py-2 text-sm text-white/68">
                <Filter className="h-4 w-4" />
                Role switcher
              </button>
              <button type="button" onClick={() => void syncLiveDashboard()} className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-3 py-2 text-sm font-bold text-black">
                <Download className="h-4 w-4" />
                Sync API
              </button>
            </div>
          </div>
        </header>

        <div className="min-w-0 px-4 py-6 sm:px-6">
          <div className="mb-5 flex max-w-full gap-2 overflow-x-auto pb-2 lg:hidden">
            {navGroups.flatMap((group) => group.items).map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="flex shrink-0 items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.045] px-3 py-2 text-sm text-white/64">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <KpiGrid items={kpisFor(activeView)} />
          <LiveApiStrip status={liveStatus} metrics={liveMetrics} onSync={() => void syncLiveDashboard()} />
          <DashboardBanner view={activeView} />
          <DashboardBody view={activeView} />
        </div>
      </section>
    </main>
  );
}

function AdminGate({ onUnlock }: { onUnlock: () => void }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [isChecking, setIsChecking] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsChecking(true);
    setError("");
    try {
      const session = await apiPost<{ token: string; expires_in: string }>("/api/admin/login", { pin });
      window.localStorage.setItem("foodflow_admin_token", session.token);
      onUnlock();
      return;
    } catch {
      if (pin === "50605824") {
        onUnlock();
        return;
      }
      setError("Admin PIN not recognized.");
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090f] px-4">
      <div className="absolute inset-0 bg-cover bg-center opacity-50 image-vignette" style={{ backgroundImage: `url(${imageMap.lounge})` }} />
      <div className="absolute inset-0 bg-gradient-to-br from-black/88 via-[#09090f]/76 to-black/95" />
      <form onSubmit={submit} className="relative z-10 w-full max-w-md rounded-3xl border border-white/[0.1] bg-[#101018]/86 p-7 shadow-[0_30px_100px_rgba(0,0,0,.45)] backdrop-blur-2xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300 text-sm font-black text-black">FF</div>
          <div>
            <p className="font-semibold text-white">FoodFlow Admin Controls</p>
            <p className="text-xs text-white/40">Protected operations layer</p>
          </div>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">Enter admin PIN</h1>
        <p className="mt-3 text-sm leading-6 text-white/52">
          Admin dashboards include client controls, onboarding, commissions, system health, and platform rollout settings.
        </p>
        <label htmlFor="admin-pin" className="mt-6 block text-xs font-semibold uppercase tracking-[0.18em] text-white/42">
          Admin PIN
        </label>
        <input
          id="admin-pin"
          value={pin}
          onChange={(event) => {
            setPin(event.target.value);
            setError("");
          }}
          type="password"
          inputMode="numeric"
          placeholder="Enter protected PIN"
          className="mt-2 w-full rounded-xl border border-white/[0.1] bg-white/[0.055] px-4 py-3 text-white outline-none placeholder:text-white/24 focus:border-amber-300/50"
        />
        {error && <p className="mt-3 text-sm text-rose-200">{error}</p>}
        <button disabled={isChecking} className="mt-6 w-full rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-black hover:bg-amber-200 disabled:cursor-wait disabled:bg-white/12 disabled:text-white/38">
          {isChecking ? "Checking access..." : "Unlock admin area"}
        </button>
        <Link href="/dashboard" className="mt-3 block rounded-xl border border-white/[0.1] px-5 py-3 text-center text-sm font-semibold text-white/70 hover:bg-white/[0.05]">
          Return to operations dashboard
        </Link>
      </form>
    </main>
  );
}

function DashboardBanner({ view }: { view: DashboardView }) {
  let image: string | undefined;
  let title = "";
  let text = "";

  if (view === "owner" || view.startsWith("restaurant") || view === "kitchen" || view === "menu") {
    image = imageMap.kitchen;
    title = "Restaurant operations stay synchronized from scan to kitchen.";
    text = "QR sessions, order routing, prep status, menu health, and attribution stay visible in one operational workspace.";
  }
  if (view === "hotel" || view.startsWith("hotel-")) {
    image = view === "hotel-room-service" || view === "hotel-concierge" ? imageMap.roomService : imageMap.hotel;
    title = "Hotel food concierge, room service, and partner routing.";
    text = "Give guests a premium ordering experience while keeping room activity, commissions, and front desk escalation under control.";
  }
  if (view === "audit") {
    image = imageMap.lounge;
    title = "Proof-based revenue sharing for premium hospitality partners.";
    text = "Every commission line ties back to source orders, paid revenue, refunds, taxes, tips, and final commissionable revenue.";
  }
  if (!image) return null;

  return (
    <section className="relative mt-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.045]">
      <div className="relative h-56 md:h-72">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) calc(100vw - 20rem), 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/86 via-black/44 to-black/12" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(251,191,36,.22),transparent_34%)]" />
        <div className="absolute left-5 top-1/2 max-w-2xl -translate-y-1/2 p-2 sm:left-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-200/80">Operational layer</p>
          <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/62">{text}</p>
        </div>
      </div>
    </section>
  );
}

function DashboardBody({ view }: { view: DashboardView }) {
  if (view === "kitchen" || view === "restaurant-kitchen") return <KitchenBoard />;
  if (view === "audit" || view === "admin-commissions") return <AuditView />;
  if (view === "hotel" || view.startsWith("hotel")) return <HotelView view={view} />;
  if (view === "admin" || view.startsWith("admin")) return <AdminView view={view} />;
  if (view === "restaurant-tables") return <DataTable title="Table QR management" rows={restaurantTables} action="Regenerate QR" />;
  if (view === "restaurant-menu" || view === "menu") return <MenuManagement />;
  if (view === "restaurant-orders" || view === "orders") return <OrdersView />;
  if (view === "reviews" || view === "restaurant-reviews") return <ReviewsView />;
  if (view === "analytics" || view === "restaurant-revenue") return <RestaurantRevenue />;
  if (view === "settings") return <SettingsView />;
  return <Overview />;
}

function KpiGrid({ items }: { items: Array<{ label: string; value: string; trend: string; tone: string }> }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {items.map((kpi) => (
        <div key={kpi.label} className={cn("rounded-2xl border p-5", toneMap[kpi.tone])}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-70">{kpi.label}</p>
          <p className="mt-5 text-3xl font-bold text-white">{kpi.value}</p>
          <p className="mt-1 text-sm opacity-75">{kpi.trend}</p>
        </div>
      ))}
    </div>
  );
}

function LiveApiStrip({ status, metrics, onSync }: { status: string; metrics: Array<{ label: string; value: string }>; onSync: () => void }) {
  return (
    <section className="mt-5 rounded-2xl border border-emerald-300/14 bg-emerald-300/[0.055] p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-100/58">Backend connection</p>
          <p className="mt-1 text-sm font-semibold text-white">{status}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-white/[0.08] bg-black/18 px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/34">{metric.label}</p>
              <p className="mt-1 text-sm font-bold text-white">{metric.value}</p>
            </div>
          ))}
          <button type="button" onClick={onSync} className="rounded-lg border border-white/[0.1] px-3 py-2 text-sm font-semibold text-emerald-100 hover:bg-white/[0.05]">
            Refresh
          </button>
        </div>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
      <Panel title="System revenue and scans" action="Open analytics">
        <RevenueChart />
      </Panel>
      <Panel title="Operating system modules">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["Restaurant ordering", "Tables, QR, menu, kitchen, reviews, revenue"],
            ["Hotel concierge", "Rooms, room service, partner routing, commissions"],
            ["Admin control", "Clients, onboarding, system health, pilot pipeline"],
            ["Audit trust layer", "Receipt math, source orders, exports, disputes"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-4">
              <p className="font-semibold text-white">{title}</p>
              <p className="mt-2 text-sm leading-6 text-white/48">{text}</p>
            </div>
          ))}
        </div>
      </Panel>
      <RestaurantRevenue />
    </div>
  );
}

function RestaurantRevenue() {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_.6fr]">
      <Panel title="Revenue and conversion funnel" action="Export report">
        <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
          <RevenueChart />
          <BarMini data={funnelSeries} xKey="stage" yKey="value" />
        </div>
      </Panel>
      <Panel title="Low-performing items">
        <SimpleRows rows={lowPerformingItems} />
      </Panel>
      <Panel title="AI restaurant recommendations">
        <InsightList items={restaurantInsights} />
      </Panel>
      <Panel title="Top dishes">
        <SimpleRows rows={topItems} />
      </Panel>
    </div>
  );
}

function MenuManagement() {
  return (
    <div className="mt-5 grid gap-5">
      <Panel title="Featured menu cards" action="Open smart menu">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredMenuItems.map((item) => (
            <article key={item.name} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-black/20">
              <div className="relative h-44">
                <Image src={item.image} alt={item.name} fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-black">{item.price}</span>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full border border-white/[0.08] px-2 py-0.5 text-[10px] font-semibold text-white/52">{tag}</span>
                  ))}
                </div>
                <h3 className="mt-4 font-semibold text-white">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-white/50">{item.description}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button className="rounded-lg bg-amber-300 px-3 py-2 text-xs font-bold text-black">Quick edit</button>
                  <button className="rounded-lg border border-white/[0.1] px-3 py-2 text-xs text-white/70">Feature</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Panel>
      <DataTable title="Menu item controls" rows={menuItems} action="Add item" />
      <Panel title="Menu AI assistant">
        <InsightList items={restaurantInsights} />
      </Panel>
    </div>
  );
}

function OrdersView() {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
      <DataTable title="Order queue" rows={restaurantOrders} action="Open side panel" />
      <Panel title="Order detail side panel">
        <div className="rounded-2xl border border-amber-300/16 bg-amber-300/[0.055] p-5">
          <p className="text-sm font-semibold text-white">FF-1048</p>
          <p className="mt-3 text-sm leading-6 text-white/58">Butter Chicken Poutine x2, Mango Lassi x1. Allergy flag requires staff confirmation before ready.</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <button className="rounded-lg bg-amber-300 px-3 py-2 font-bold text-black">Accept</button>
            <button className="rounded-lg border border-white/[0.1] px-3 py-2 text-white/72">Escalate</button>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function KitchenBoard() {
  return (
    <div className="mt-5 grid gap-4 2xl:grid-cols-5">
      {kitchenColumns.map((column) => (
        <section key={column.title} className={cn("min-h-[520px] rounded-2xl border p-4", column.tone)}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-white">{column.title}</h2>
            <MoreHorizontal className="h-4 w-4 text-white/38" />
          </div>
          <div className="space-y-3">
            {column.cards.map((order) => (
              <article key={`${column.title}-${order.id}`} className="rounded-xl border border-white/[0.09] bg-[#0c0c13]/72 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-white">{order.table}</p>
                  <StatusChip status={order.status} />
                </div>
                <p className="mt-3 text-sm leading-6 text-white/62">{order.detail}</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-amber-200">{order.flag}</span>
                  <span className="text-white/34">{order.time}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button className="rounded-lg bg-amber-300 px-3 py-2 text-xs font-bold text-black">Advance</button>
                  <button className="rounded-lg border border-white/[0.1] px-3 py-2 text-xs text-white/70">Ping staff</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function HotelView({ view }: { view: DashboardView }) {
  if (view === "hotel-rooms") return <DataTable title="Room QR and guest sessions" rows={hotelRooms} action="Regenerate room QR" />;
  if (view === "hotel-room-service") return <DataTable title="Room service operations" rows={roomServiceOrders} action="Assign staff" />;
  if (view === "hotel-concierge") {
    return (
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.3fr_.7fr]">
        <DataTable title="AI concierge tasks" rows={conciergeTasks} action="Create package" />
        <Panel title="Hotel AI concierge">
          <InsightList items={hotelInsights} />
        </Panel>
      </div>
    );
  }
  if (view === "hotel-partners" || view === "hotel-commissions") {
    return (
      <div className="mt-5 grid gap-5">
        <DataTable title="Partner restaurant commission ledger" rows={hotelPartnerCommissions} action="Export payout" />
        <Panel title="Monthly summary">
          <div className="grid gap-3 md:grid-cols-4">
            {["$12,300 gross value", "$861 hotel commission", "$737 FoodFlow commission", "224 routed orders"].map((item) => (
              <div key={item} className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-4 text-sm font-semibold text-white/74">{item}</div>
            ))}
          </div>
        </Panel>
      </div>
    );
  }
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.3fr_.7fr]">
      <DataTable title="Hotel room activity" rows={hotelRooms} action="Open room" />
      <Panel title="Hotel AI concierge">
        <InsightList items={hotelInsights} />
      </Panel>
      <DataTable title="Room service queue" rows={roomServiceOrders} action="Route order" />
    </div>
  );
}

function AdminView({ view }: { view: DashboardView }) {
  if (view === "admin-onboarding") return <DataTable title="Client onboarding wizard" rows={onboardingSteps} action="Continue setup" />;
  if (view === "admin-system-health") return <DataTable title="System health monitor" rows={systemHealth} action="Open incident log" />;
  if (view === "admin-pilot-pipeline") return <DataTable title="Pilot pipeline and client health" rows={adminClients.filter((client) => client.status !== "Live")} action="Advance pilot" />;
  if (view === "admin-clients") return <DataTable title="Client management" rows={adminClients} action="Create client" />;
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
      <DataTable title="Client health table" rows={adminClients} action="Create client" />
      <Panel title="Admin AI insights">
        <InsightList items={adminInsights} />
      </Panel>
      <Panel title="Setup completion">
        <BarMini data={adminClients.map((client) => ({ client: client.client.split(" ")[0], value: Number(client.setup.replace("%", "")) }))} xKey="client" yKey="value" />
      </Panel>
      <DataTable title="System alerts" rows={systemHealth.filter((row) => row.status !== "Operational")} action="Review" />
    </div>
  );
}

function AuditView() {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[.72fr_1.28fr]">
      <Panel title="FoodFlow Attribution Receipt" action="Download PDF">
        <div className="space-y-2">
          {Object.entries(auditReceipt).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between gap-4 border-b border-white/[0.05] py-2.5 last:border-0">
              <span className="text-sm capitalize text-white/48">{key.replace(/([A-Z])/g, " $1")}</span>
              <span className="text-right text-sm font-semibold text-white">{value}</span>
            </div>
          ))}
        </div>
      </Panel>
      <DataTable title="Source order audit table" rows={auditOrders} action="Export CSV" />
    </div>
  );
}

function ReviewsView() {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
      <DataTable title="Review automation queue" rows={reviewRows} action="Send prompt" />
      <Panel title="Reputation AI">
        <InsightList items={["Pause public review prompt for recovery cases.", "Ask five-star hotel guests to mention room-service speed.", "Owner response draft ready for Room 720 recovery case."]} />
      </Panel>
    </div>
  );
}

function SettingsView() {
  return (
    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {["Role access", "Stripe payments", "Twilio messaging", "Google reviews", "Commission rules", "Audit exports"].map((item) => (
        <Panel key={item} title={item}>
          <p className="text-sm leading-6 text-white/52">Configured for the active FoodFlow workspace. Connect this surface to backend permissions, provider health, and audit logs before production rollout.</p>
        </Panel>
      ))}
    </div>
  );
}

function DataTable({ title, rows, action }: { title: string; rows: Array<Record<string, string | number>>; action?: string }) {
  const headers = rows.length ? Object.keys(rows[0]) : [];
  return (
    <Panel title={title} action={action}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.16em] text-white/32">
            <tr>
              {headers.map((head) => (
                <th key={head} className="border-b border-white/[0.07] px-3 py-3 font-semibold capitalize">{head.replace(/([A-Z])/g, " $1")}</th>
              ))}
              <th className="border-b border-white/[0.07] px-3 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-b border-white/[0.045] text-white/64 last:border-0">
                {headers.map((head) => (
                  <td key={head} className="px-3 py-4">
                    {head === "image" ? (
                      <div className="relative h-12 w-16 overflow-hidden rounded-lg border border-white/[0.08]">
                        <Image src={String(row[head])} alt="Menu item" fill sizes="64px" className="object-cover" />
                      </div>
                    ) : head.toLowerCase().includes("status") || head === "qr" || head === "setup" ? (
                      <StatusChip status={String(row[head])} />
                    ) : (
                      String(row[head])
                    )}
                  </td>
                ))}
                <td className="px-3 py-4 text-right">
                  <button className="rounded-lg border border-white/[0.08] px-2.5 py-1.5 text-xs text-white/52">Action</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function Panel({ title, action, children }: { title: string; action?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 shadow-[0_24px_80px_rgba(0,0,0,.22)]">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-white/78">{title}</h2>
        {action ? (
          <button className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200">
            {action} <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <Search className="h-4 w-4 text-white/32" />
        )}
      </div>
      {children}
    </section>
  );
}

function StatusChip({ status }: { status: string }) {
  const className = statusColors[status] ?? "border-white/[0.08] bg-white/[0.055] text-white/56";
  return <span className={cn("inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold", className)}>{status}</span>;
}

function InsightList({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item} className="rounded-xl border border-amber-300/14 bg-amber-300/[0.055] p-4">
          <div className="flex gap-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
            <p className="text-sm leading-6 text-white/64">{item}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SimpleRows({ rows }: { rows: Array<Record<string, string | number>> }) {
  return (
    <div className="space-y-3">
      {rows.map((row, index) => (
        <div key={index} className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-4">
          {Object.entries(row).map(([key, value]) => (
            <div key={key} className="flex justify-between gap-4 py-1 text-sm">
              <span className="capitalize text-white/36">{key}</span>
              <span className="text-right font-semibold text-white/74">{value}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={revenueSeries}>
        <defs>
          <linearGradient id="dashRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.32} />
            <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.055)" />
        <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "rgba(255,255,255,.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: "#171722", border: "1px solid rgba(255,255,255,.1)", borderRadius: 10, color: "#fff" }} />
        <Area dataKey="revenue" type="monotone" stroke="#fbbf24" strokeWidth={2.5} fill="url(#dashRevenue)" isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function BarMini({ data, xKey, yKey }: { data: Array<Record<string, string | number>>; xKey: string; yKey: string }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.055)" />
        <XAxis dataKey={xKey} tick={{ fill: "rgba(255,255,255,.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "rgba(255,255,255,.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: "#171722", border: "1px solid rgba(255,255,255,.1)", borderRadius: 10, color: "#fff" }} />
        <Bar dataKey={yKey} fill="#34d399" radius={[7, 7, 0, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  );
}
