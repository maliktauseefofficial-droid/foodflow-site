export const adminKpis = [
  { label: "Total clients", value: "23", trend: "14 live", tone: "emerald" },
  { label: "Active pilots", value: "6", trend: "3 onboarding", tone: "amber" },
  { label: "Restaurants live", value: "11", trend: "+2 this month", tone: "violet" },
  { label: "Hotels live", value: "3", trend: "2 in pilot", tone: "emerald" },
  { label: "QR scans", value: "48.2k", trend: "month to date", tone: "amber" },
  { label: "Commission due", value: "$12.9k", trend: "verified", tone: "violet" },
];

export const adminClients = [
  { client: "Spice Route Kitchen", type: "Restaurant", city: "Toronto", status: "Live", setup: "96%", lastActivity: "8m ago", revenue: "$18.4k", commission: "$1,062", health: "94" },
  { client: "Harbourfront Grill", type: "Restaurant", city: "Toronto", status: "Pilot", setup: "82%", lastActivity: "14m ago", revenue: "$12.8k", commission: "$896", health: "86" },
  { client: "Downtown Boutique Hotel", type: "Hotel", city: "Toronto", status: "Pilot", setup: "74%", lastActivity: "21m ago", revenue: "$8.9k", commission: "$623", health: "78" },
  { client: "Niagara View Lodge", type: "Hotel", city: "Niagara Falls", status: "Live", setup: "91%", lastActivity: "34m ago", revenue: "$15.6k", commission: "$1,092", health: "89" },
  { client: "Blue Mountain Food Trail", type: "Tourism", city: "Blue Mountain", status: "Evaluation", setup: "48%", lastActivity: "2h ago", revenue: "$2.1k", commission: "$147", health: "62" },
  { client: "Lakeside Shawarma", type: "Restaurant", city: "Toronto", status: "Churn risk", setup: "59%", lastActivity: "3d ago", revenue: "$3.8k", commission: "$266", health: "42" },
];

export const onboardingSteps = [
  { step: "Create organization", owner: "FoodFlow", status: "Done" },
  { step: "Add location", owner: "Client", status: "Done" },
  { step: "Add staff contacts", owner: "Client", status: "Done" },
  { step: "Upload menu", owner: "Client", status: "In progress" },
  { step: "Add allergens and dietary tags", owner: "FoodFlow", status: "Blocked" },
  { step: "Generate QR codes", owner: "FoodFlow", status: "Queued" },
  { step: "Configure AI assistant", owner: "FoodFlow", status: "Queued" },
  { step: "Add Google review link", owner: "Client", status: "Queued" },
  { step: "Set commission rule", owner: "Finance", status: "Queued" },
  { step: "Test order flow", owner: "FoodFlow", status: "Queued" },
  { step: "Go live", owner: "FoodFlow", status: "Queued" },
];

export const systemHealth = [
  { service: "Website", status: "Operational", latency: "92ms", issue: "None" },
  { service: "Database", status: "Operational", latency: "41ms", issue: "None" },
  { service: "Stripe", status: "Operational", latency: "180ms", issue: "None" },
  { service: "Twilio", status: "Degraded", latency: "620ms", issue: "3 failed notifications" },
  { service: "Email", status: "Operational", latency: "204ms", issue: "None" },
  { service: "AI provider", status: "Operational", latency: "1.2s", issue: "None" },
  { service: "Payment webhooks", status: "Operational", latency: "76ms", issue: "None" },
  { service: "Review automation", status: "Watch", latency: "310ms", issue: "Low retry queue" },
];

export const adminInsights = [
  "Lakeside Shawarma churn risk increased after three days without QR scans.",
  "Spice Route Kitchen is ready for investor case-study export.",
  "Downtown Boutique Hotel needs allergen tagging before QR launch.",
];
