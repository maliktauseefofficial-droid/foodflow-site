export const revenueSeries = [
  { month: "Jan", revenue: 12400, orders: 342, scans: 1820 },
  { month: "Feb", revenue: 15800, orders: 428, scans: 2340 },
  { month: "Mar", revenue: 14200, orders: 391, scans: 2100 },
  { month: "Apr", revenue: 18900, orders: 512, scans: 2890 },
  { month: "May", revenue: 21300, orders: 587, scans: 3240 },
  { month: "Jun", revenue: 24800, orders: 672, scans: 3890 },
  { month: "Jul", revenue: 28400, orders: 748, scans: 4280 },
];

export const funnelSeries = [
  { stage: "QR scans", value: 4280 },
  { stage: "Sessions", value: 3124 },
  { stage: "Add to cart", value: 1842 },
  { stage: "Paid orders", value: 612 },
];

export const topItems = [
  { item: "Butter Chicken Poutine", orders: 248, revenue: "$4,960" },
  { item: "Mango Lassi", orders: 312, revenue: "$2,184" },
  { item: "Niagara Peach Salad", orders: 189, revenue: "$2,835" },
  { item: "CN Tower Burger", orders: 176, revenue: "$3,344" },
  { item: "Toronto Smash Tacos", orders: 143, revenue: "$2,717" },
];

export const reviewRows = [
  { guest: "A. Patel", source: "Google", rating: "5.0", status: "Published", prompt: "SMS", order: "FF-1049" },
  { guest: "M. Chen", source: "Google", rating: "4.8", status: "Requested", prompt: "QR receipt", order: "FF-1050" },
  { guest: "Room 720", source: "Internal", rating: "3.9", status: "Recovery", prompt: "Front desk", order: "RS-2204" },
  { guest: "J. Morgan", source: "Yelp", rating: "5.0", status: "Published", prompt: "SMS", order: "FF-1051" },
];

export const auditReceipt = {
  period: "May 2026",
  client: "Spice Route Kitchen",
  qrScans: "4,280",
  attributedOrders: "612",
  paidAttributedRevenue: "$18,420",
  refundAdjustments: "-$380",
  taxExcluded: "-$1,940",
  tipsExcluded: "-$920",
  commissionableRevenue: "$15,180",
  commissionRate: "7%",
  commissionDue: "$1,062.60",
  reviewsGenerated: "96",
  topConvertingQr: "Table 7",
  topDish: "Butter Chicken Poutine",
};

export const auditOrders = [
  { order: "FF-8891", source: "Table 7 QR", paid: "$84.20", tax: "$8.40", tip: "$12.00", commissionable: "$63.80", status: "Included" },
  { order: "FF-8892", source: "Hotel Room 418", paid: "$31.00", tax: "$3.10", tip: "$4.00", commissionable: "$23.90", status: "Included" },
  { order: "FF-8893", source: "Patio QR", paid: "$42.50", tax: "$4.20", tip: "$0.00", commissionable: "$38.30", status: "Included" },
  { order: "FF-8894", source: "Table 12 QR", paid: "$18.00", tax: "$1.80", tip: "$2.00", commissionable: "$0.00", status: "Refunded" },
  { order: "FF-8895", source: "Tourism link", paid: "$96.40", tax: "$9.60", tip: "$14.00", commissionable: "$72.80", status: "Included" },
];

export const statusColors: Record<string, string> = {
  Live: "bg-emerald-300/12 text-emerald-200 border-emerald-300/20",
  Pilot: "bg-amber-300/12 text-amber-200 border-amber-300/20",
  Evaluation: "bg-sky-300/12 text-sky-200 border-sky-300/20",
  "Churn risk": "bg-rose-300/12 text-rose-200 border-rose-300/20",
  Operational: "bg-emerald-300/12 text-emerald-200 border-emerald-300/20",
  Degraded: "bg-rose-300/12 text-rose-200 border-rose-300/20",
  Watch: "bg-amber-300/12 text-amber-200 border-amber-300/20",
  Done: "bg-emerald-300/12 text-emerald-200 border-emerald-300/20",
  "In progress": "bg-amber-300/12 text-amber-200 border-amber-300/20",
  Blocked: "bg-rose-300/12 text-rose-200 border-rose-300/20",
  Queued: "bg-white/[0.055] text-white/52 border-white/[0.08]",
  Pending: "bg-amber-300/12 text-amber-200 border-amber-300/20",
  Paid: "bg-emerald-300/12 text-emerald-200 border-emerald-300/20",
};
