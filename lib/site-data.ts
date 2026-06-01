import {
  BarChart3,
  Bot,
  Building2,
  ChefHat,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  Hotel,
  LineChart,
  MapPin,
  MessageSquareText,
  QrCode,
  Receipt,
  ShieldCheck,
  Star,
  Store,
  Utensils,
  WalletCards,
} from "lucide-react";

export const imageMap = {
  hero: "/images/backgrounds/evening_dinner_by_the_waterfront.png",
  restaurant: "/images/backgrounds/restaurant-operations.png",
  hotel: "/images/hotel/cozy_luxury_suite_with_city_view.png",
  roomService: "/images/hotel/luxurious_breakfast_in_bed_experience.png",
  tourism: "/images/backgrounds/evening_dinner_by_the_waterfront.png",
  lounge: "/images/backgrounds/intimate_luxury_lounge_at_night.png",
  kitchen: "/images/dashboard/modern_professional_restaurant_kitchen_interior.png",
  dashboard: "/images/dashboard/dashboard-atmosphere.png",
  food: {
    poutine: "/images/food/cozy_poutine_with_creamy_sauce.png",
    biryani: "/images/food/rustic_biryani_with_lamb_and_herbs.png",
    shawarma: "/images/food/grilled_shawarma_wrap_with_vibrant_fillings.png",
    paneerWrap: "/images/food/grilled_wrap_with_vibrant_fillings.png",
    burger: "/images/food/gourmet_cheeseburger_close_up_on_dark_slate.png",
    breakfast: "/images/hotel/luxurious_breakfast_in_bed_experience.png",
  },
};

export const navLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Dashboards", href: "/dashboards" },
  { label: "Pilot", href: "/pilot" },
  { label: "About", href: "/about" },
];

export const processSteps = [
  { label: "QR Scan", icon: QrCode },
  { label: "Smart Menu", icon: Utensils },
  { label: "AI Assistant", icon: Bot },
  { label: "Order", icon: CreditCard },
  { label: "Review", icon: Star },
  { label: "Revenue", icon: Receipt },
];

export const platformModules = [
  {
    title: "QR Smart Menu",
    description: "Dynamic scan-to-order menus with source tracking, item availability, modifiers, and campaign attribution.",
    icon: QrCode,
    metric: "48.2k monthly scans",
  },
  {
    title: "AI Menu Assistant",
    description: "Answers dietary questions, recommends profitable pairings, and turns intent into higher-value carts.",
    icon: Bot,
    metric: "18% upsell lift",
  },
  {
    title: "Kitchen Workflow",
    description: "Rush-ready order columns, urgency flags, allergy tags, prep timers, and room or table routing.",
    icon: ChefHat,
    metric: "Live ticket control",
  },
  {
    title: "Review Automation",
    description: "Post-meal review flows with consent-aware messaging and recovery prompts for low-friction feedback.",
    icon: MessageSquareText,
    metric: "892 reviews generated",
  },
  {
    title: "Attribution Engine",
    description: "Connects scans, sessions, paid orders, refunds, and commissions into an auditable revenue record.",
    icon: Receipt,
    metric: "Proof-based reports",
  },
  {
    title: "Role Dashboards",
    description: "Distinct owner, admin, kitchen, hotel, and audit views for the people actually running the operation.",
    icon: BarChart3,
    metric: "5 dashboard modes",
  },
];

export const solutionCards = [
  {
    title: "Restaurants",
    href: "/dashboard/owner",
    image: imageMap.restaurant,
    icon: Store,
    pain: "QR menus rarely prove which traffic became paid revenue.",
    help: "FoodFlow AI links every scan to sessions, orders, reviews, and commissionable revenue.",
    outcome: "Higher conversion, trusted reports, cleaner rush operations.",
  },
  {
    title: "Hotels",
    href: "/dashboard/hotel",
    image: imageMap.hotel,
    icon: Hotel,
    pain: "In-room dining and partner referrals are fragmented and hard to monetize.",
    help: "Room QR flows route guests to hotel kitchens or partner restaurants with commission tracking.",
    outcome: "New guest revenue without adding another concierge workflow.",
  },
  {
    title: "Tourism Corridors",
    href: "/pilot",
    image: imageMap.tourism,
    icon: MapPin,
    pain: "Visitor food traffic is high, but restaurants cannot see where demand originates.",
    help: "Campaign and location attribution reveal which attractions, hotels, and events drive orders.",
    outcome: "Measurable food trails for Toronto, Niagara, and resort districts.",
  },
  {
    title: "Multi-location Operators",
    href: "/dashboard/admin",
    image: imageMap.dashboard,
    icon: Building2,
    pain: "Owners need a clean view across locations, not scattered spreadsheets.",
    help: "Admin dashboards compare partner health, revenue, setup progress, alerts, and pipeline.",
    outcome: "Central control for pilots, growth, and finance reconciliation.",
  },
];

export const featuredMenuItems = [
  {
    name: "Butter Chicken Poutine",
    price: "$18",
    image: imageMap.food.poutine,
    tags: ["Bestseller", "Halal option", "Medium spice"],
    description: "Crisp fries, cheese curds, butter chicken gravy, herbs, and QR upsell pairing.",
  },
  {
    name: "Lamb Biryani",
    price: "$24",
    image: imageMap.food.biryani,
    tags: ["Chef pick", "Aromatic", "Dinner"],
    description: "Slow-cooked lamb, saffron rice, fried onions, mint, and premium hospitality plating.",
  },
  {
    name: "Chicken Shawarma Wrap",
    price: "$16",
    image: imageMap.food.shawarma,
    tags: ["Fast casual", "High conversion", "Lunch"],
    description: "Grilled chicken, pickles, garlic sauce, crisp vegetables, and tracked add-ons.",
  },
  {
    name: "Paneer Tikka Wrap",
    price: "$15",
    image: imageMap.food.paneerWrap,
    tags: ["Vegetarian", "Spicy", "Popular"],
    description: "Charred paneer, green chutney, onions, peppers, and vegetarian filter support.",
  },
  {
    name: "Gourmet Cheeseburger",
    price: "$19",
    image: imageMap.food.burger,
    tags: ["Western", "Bestseller", "Room service"],
    description: "Double patty, cheddar, pickles, tomato, signature sauce, and hotel routing support.",
  },
  {
    name: "Luxury Breakfast Tray",
    price: "$28",
    image: imageMap.food.breakfast,
    tags: ["Room service", "Breakfast", "Hotel"],
    description: "Croissant, eggs, fruit, tea, juice, and pre-order flow for hotel guests.",
  },
];

export const dashboardTypes = [
  { id: "owner", label: "Owner", title: "Restaurant Owner Dashboard", icon: LineChart },
  { id: "admin", label: "Admin", title: "FoodFlow Admin Dashboard", icon: ShieldCheck },
  { id: "kitchen", label: "Kitchen", title: "Kitchen Staff Dashboard", icon: ChefHat },
  { id: "hotel", label: "Hotel", title: "Hotel Partner Dashboard", icon: Hotel },
  { id: "audit", label: "Audit", title: "Attribution Audit View", icon: FileCheck2 },
];

export const pilotStats = [
  { label: "Pilot locations", value: "1-3" },
  { label: "Target corridor", value: "Downtown Toronto" },
  { label: "Primary proof", value: "Scan to revenue" },
  { label: "Reporting cadence", value: "Weekly" },
];

export const dashboardNav = [
  { label: "Overview", href: "/dashboard", icon: BarChart3 },
  { label: "Owner", href: "/dashboard/owner", icon: Store },
  { label: "Admin", href: "/dashboard/admin", icon: ShieldCheck },
  { label: "Kitchen", href: "/dashboard/kitchen", icon: ChefHat },
  { label: "Hotel", href: "/dashboard/hotel", icon: Hotel },
  { label: "Orders", href: "/dashboard/orders", icon: ClipboardCheck },
  { label: "Reviews", href: "/dashboard/reviews", icon: Star },
  { label: "Analytics", href: "/dashboard/analytics", icon: LineChart },
  { label: "Menu", href: "/dashboard/menu", icon: Utensils },
  { label: "Settings", href: "/dashboard/settings", icon: WalletCards },
];

export const kpiSets = {
  owner: [
    { label: "QR scans", value: "248", trend: "+18%", tone: "amber" },
    { label: "Sessions", value: "184", trend: "74% engaged", tone: "emerald" },
    { label: "Paid revenue", value: "$3,420", trend: "84 orders", tone: "amber" },
    { label: "Avg rating", value: "4.8", trend: "12 reviews", tone: "violet" },
  ],
  admin: [
    { label: "Total clients", value: "23", trend: "14 live", tone: "emerald" },
    { label: "Active pilots", value: "6", trend: "3 onboarding", tone: "amber" },
    { label: "Attributed revenue", value: "$184k", trend: "month to date", tone: "violet" },
    { label: "Commission due", value: "$12.9k", trend: "verified", tone: "amber" },
  ],
  kitchen: [
    { label: "Incoming", value: "12", trend: "rush mode", tone: "rose" },
    { label: "Preparing", value: "8", trend: "avg 7m", tone: "amber" },
    { label: "Ready", value: "5", trend: "pickup now", tone: "emerald" },
    { label: "Completed", value: "96", trend: "today", tone: "violet" },
  ],
  hotel: [
    { label: "Room scans", value: "143", trend: "+22%", tone: "amber" },
    { label: "Guest orders", value: "43", trend: "today", tone: "emerald" },
    { label: "Hotel commission", value: "$198", trend: "7% rate", tone: "violet" },
    { label: "Feedback", value: "4.7", trend: "guest score", tone: "amber" },
  ],
  audit: [
    { label: "Scans", value: "4,280", trend: "verified", tone: "amber" },
    { label: "Attributed orders", value: "612", trend: "paid only", tone: "emerald" },
    { label: "Refunds", value: "$380", trend: "deducted", tone: "rose" },
    { label: "Commission due", value: "$1,262", trend: "approved", tone: "violet" },
  ],
};
