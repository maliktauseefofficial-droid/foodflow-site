export const revenueData = [
  { month: "Jan", revenue: 12400, orders: 342, scans: 1820 },
  { month: "Feb", revenue: 15800, orders: 428, scans: 2340 },
  { month: "Mar", revenue: 14200, orders: 391, scans: 2100 },
  { month: "Apr", revenue: 18900, orders: 512, scans: 2890 },
  { month: "May", revenue: 21300, orders: 587, scans: 3240 },
  { month: "Jun", revenue: 24800, orders: 672, scans: 3890 },
  { month: "Jul", revenue: 28400, orders: 748, scans: 4280 },
];

export const topDishes = [
  { name: "Butter Chicken Poutine", orders: 248, revenue: 4960 },
  { name: "Niagara Peach Salad", orders: 189, revenue: 2835 },
  { name: "CN Tower Burger", orders: 176, revenue: 3344 },
  { name: "Mango Lassi", orders: 312, revenue: 2184 },
  { name: "Toronto Smash Tacos", orders: 143, revenue: 2717 },
];

export const funnelData = [
  { name: "QR Scans", value: 4280, fill: "#fbbf24" },
  { name: "Menu Views", value: 3124, fill: "#f59e0b" },
  { name: "Add to Cart", value: 1842, fill: "#10b981" },
  { name: "Completed Orders", value: 612, fill: "#059669" },
];

export const restaurantDashboard = {
  todayScans: 248,
  todayOrders: 84,
  attributedRevenue: 3420,
  commissionDue: 239,
  reviewsGenerated: 12,
  upsellRevenue: 640,
  avgOrderValue: 40.7,
  conversionRate: 33.9,
};

export const adminDashboard = {
  totalPartners: 23,
  totalScansThisMonth: 48200,
  totalRevenueTracked: 184000,
  commissionCollected: 12880,
  reviewsGenerated: 892,
  activeLocations: 14,
};

export const kitchenBoard = [
  { id: "T7", items: ["Butter Chicken Poutine x2", "Mango Lassi x1"], status: "preparing", time: "3 min ago", priority: "high" },
  { id: "T12", items: ["CN Tower Burger x1", "Niagara Peach Salad x1"], status: "ready", time: "8 min ago", priority: "normal" },
  { id: "T3", items: ["Toronto Smash Tacos x3"], status: "new", time: "1 min ago", priority: "normal" },
  { id: "T9", items: ["Mango Lassi x2", "Butter Chicken Poutine x1"], status: "preparing", time: "5 min ago", priority: "normal" },
];

export const attributionReceipt = {
  period: "July 2025",
  location: "CN Tower Restaurant Group",
  qrScans: 4280,
  attributedOrders: 612,
  paidAttributedRevenue: 18420,
  refundAdjustments: -380,
  commissionableRevenue: 18040,
  commissionRate: 7,
  commissionDue: 1262,
  reviewsGenerated: 96,
  topDish: "Butter Chicken Poutine",
  aiRecommendation: "Bundle Mango Lassi with high-view dishes to increase average order value by an estimated 18%.",
};

export const torontoLocations = [
  { name: "CN Tower", description: "1.5M annual visitors", category: "Landmark", emoji: "🗼" },
  { name: "Ripley's Aquarium", description: "1.1M annual visitors", category: "Attraction", emoji: "🐠" },
  { name: "Rogers Centre", description: "Major events venue", category: "Sports", emoji: "⚾" },
  { name: "Harbourfront", description: "High tourist foot traffic", category: "Tourism", emoji: "🌊" },
  { name: "Union Station", description: "300K daily commuters", category: "Transit Hub", emoji: "🚉" },
  { name: "Niagara Falls", description: "14M annual visitors", category: "Tourism", emoji: "💧" },
  { name: "Blue Mountain", description: "2.4M annual visitors", category: "Resort", emoji: "⛷️" },
  { name: "Canada's Wonderland", description: "3.8M annual visitors", category: "Theme Park", emoji: "🎢" },
];

export const modules = [
  {
    id: "qr-menu",
    title: "QR Smart Menu",
    description: "Scan-to-order menus that track every view and conversion. Update in real time.",
    icon: "QrCode",
    color: "#fbbf24",
  },
  {
    id: "ai-assistant",
    title: "AI Menu Assistant",
    description: "Recommends dishes, upsells, handles dietary questions, and captures intent.",
    icon: "Bot",
    color: "#10b981",
  },
  {
    id: "attribution",
    title: "Revenue Attribution Engine",
    description: "Connects every QR scan to a completed order and payment with full audit trail.",
    icon: "TrendingUp",
    color: "#fbbf24",
  },
  {
    id: "owner-dashboard",
    title: "Restaurant Owner Dashboard",
    description: "Real-time orders, revenue, top dishes, review tracking, and commission reports.",
    icon: "LayoutDashboard",
    color: "#10b981",
  },
  {
    id: "kitchen",
    title: "Kitchen Staff View",
    description: "Live order queue with priority flags, prep timers, and table routing.",
    icon: "ChefHat",
    color: "#f43f5e",
  },
  {
    id: "reviews",
    title: "Review Automation",
    description: "Post-meal SMS requests for Google and Yelp reviews with automated follow-ups.",
    icon: "Star",
    color: "#fbbf24",
  },
  {
    id: "hotel",
    title: "Hotel Food Concierge",
    description: "Room QR ordering from hotel kitchen or partner restaurants with commission tracking.",
    icon: "Hotel",
    color: "#10b981",
  },
  {
    id: "ar-menu",
    title: "AR / 3D Hero Dish Menu",
    description: "Interactive 3D dish previews directly in the browser — no app required.",
    icon: "Layers",
    color: "#a78bfa",
  },
  {
    id: "admin",
    title: "FoodFlow Admin Dashboard",
    description: "Platform-wide analytics, partner management, and commission collection.",
    icon: "Shield",
    color: "#f43f5e",
  },
  {
    id: "receipt",
    title: "Attribution Receipt",
    description: "Transparent, auditable revenue-sharing reports for every restaurant partner.",
    icon: "Receipt",
    color: "#fbbf24",
  },
];

export const problems = [
  {
    title: "Customers Scan But Don't Convert",
    description: "QR codes get scanned but restaurants can't track whether a sale happened.",
    icon: "ScanLine",
  },
  {
    title: "Menus Are Static and Untrackable",
    description: "PDF menus and laminated cards can't be updated, measured, or personalized.",
    icon: "FileX",
  },
  {
    title: "Reviews Are Inconsistent",
    description: "Most happy customers don't leave reviews. Unhappy ones always do.",
    icon: "StarOff",
  },
  {
    title: "Marketing Reports Aren't Trusted",
    description: "Restaurant owners can't verify which app or campaign drove actual revenue.",
    icon: "BarChart2",
  },
  {
    title: "Staff Miss Orders During Rush",
    description: "High-volume periods cause missed items, wrong tables, and poor guest experience.",
    icon: "AlertTriangle",
  },
  {
    title: "Hotels Miss Commission Opportunities",
    description: "In-room dining is untracked and off-property restaurant referrals earn nothing.",
    icon: "DollarSign",
  },
];

export const solutionSteps = [
  { label: "QR Scan", icon: "QrCode", color: "#fbbf24" },
  { label: "Smart Menu", icon: "Utensils", color: "#f59e0b" },
  { label: "AI Assistant", icon: "Bot", color: "#10b981" },
  { label: "Order", icon: "ShoppingCart", color: "#059669" },
  { label: "Kitchen", icon: "ChefHat", color: "#f43f5e" },
  { label: "Payment", icon: "CreditCard", color: "#fbbf24" },
  { label: "Review", icon: "Star", color: "#a78bfa" },
  { label: "Attribution", icon: "Receipt", color: "#10b981" },
];

export const trustBadges = [
  { title: "Secure Payments", description: "All payments processed by Stripe. No card data stored.", icon: "Lock" },
  { title: "SMS Consent & Opt-Out", description: "CASL-compliant messaging with instant unsubscribe.", icon: "MessageSquare" },
  { title: "PIPEDA-Aware", description: "Data handling aligned with Canadian privacy law.", icon: "Shield" },
  { title: "No Facial Recognition", description: "AI menu assistance only — zero biometric data collected.", icon: "EyeOff" },
  { title: "Allergy Guardrails", description: "AI flags allergens and escalates to staff when needed.", icon: "AlertCircle" },
  { title: "Transparent Audit Logs", description: "Every scan, order, and commission is logged and auditable.", icon: "FileCheck" },
];

export const testimonials = [
  {
    name: "Marco Velez",
    role: "Owner, Harbourfront Bistro",
    quote: "FoodFlow AI showed me exactly which QR scans turned into orders. I finally trust my marketing numbers.",
    avatar: "MV",
  },
  {
    name: "Sarah Kim",
    role: "F&B Director, Niagara Hotel Group",
    quote: "The room QR ordering increased our in-house dining revenue by 34% in the first month. The commission tracking is seamless.",
    avatar: "SK",
  },
  {
    name: "David Chen",
    role: "Operations Lead, CN Tower Dining",
    quote: "Staff love the kitchen board. No more missed orders during peak tourist hours.",
    avatar: "DC",
  },
];
