export const restaurantKpis = [
  { label: "QR scans", value: "248", trend: "+18% today", tone: "amber" },
  { label: "Active sessions", value: "37", trend: "12 ordering", tone: "emerald" },
  { label: "Paid revenue", value: "$3,420", trend: "84 orders", tone: "amber" },
  { label: "Commissionable", value: "$3,060", trend: "$214 due", tone: "violet" },
  { label: "Reviews", value: "12", trend: "4.8 average", tone: "emerald" },
  { label: "Upsell revenue", value: "$640", trend: "+18% AOV", tone: "amber" },
];

export const restaurantTables = [
  { table: "Table 1", qr: "Active", session: "Browsing", order: "No order", dwell: "18m", lastScan: "2m ago" },
  { table: "Table 3", qr: "Active", session: "Ordering", order: "Preparing", dwell: "31m", lastScan: "6m ago" },
  { table: "Table 7", qr: "Active", session: "Paid", order: "Ready", dwell: "42m", lastScan: "12m ago" },
  { table: "Table 9", qr: "Needs print", session: "None", order: "None", dwell: "-", lastScan: "2d ago" },
  { table: "Patio 2", qr: "Active", session: "Review sent", order: "Completed", dwell: "54m", lastScan: "22m ago" },
];

export const menuItems = [
  {
    item: "Butter Chicken Poutine",
    image: "/images/food/cozy_poutine_with_creamy_sauce.png",
    category: "Hero dishes",
    available: "On",
    hero: "Yes",
    allergy: "Verified",
    tags: "Halal option, dairy",
    spice: "Medium",
    prep: "12m",
    price: "$18",
    media: "Ready",
    ar: "Ready",
  },
  {
    item: "Lamb Biryani",
    image: "/images/food/rustic_biryani_with_lamb_and_herbs.png",
    category: "Mains",
    available: "On",
    hero: "Chef pick",
    allergy: "Verified",
    tags: "Halal, aromatic",
    spice: "Medium",
    prep: "18m",
    price: "$24",
    media: "Ready",
    ar: "Queued",
  },
  {
    item: "Chicken Shawarma Wrap",
    image: "/images/food/grilled_shawarma_wrap_with_vibrant_fillings.png",
    category: "Mains",
    available: "Low",
    hero: "No",
    allergy: "Verified",
    tags: "Halal, garlic",
    spice: "Medium",
    prep: "8m",
    price: "$16",
    media: "Ready",
    ar: "Ready",
  },
  {
    item: "Paneer Tikka Wrap",
    image: "/images/food/grilled_wrap_with_vibrant_fillings.png",
    category: "Vegetarian",
    available: "On",
    hero: "No",
    allergy: "Verified",
    tags: "Vegetarian, dairy",
    spice: "Hot",
    prep: "9m",
    price: "$15",
    media: "Ready",
    ar: "Ready",
  },
  {
    item: "Gourmet Cheeseburger",
    image: "/images/food/gourmet_cheeseburger_close_up_on_dark_slate.png",
    category: "Fast casual",
    available: "On",
    hero: "Room service",
    allergy: "Needs review",
    tags: "Gluten, dairy",
    spice: "None",
    prep: "11m",
    price: "$19",
    media: "Ready",
    ar: "Missing",
  },
  {
    item: "Luxury Breakfast Tray",
    image: "/images/hotel/luxurious_breakfast_in_bed_experience.png",
    category: "Hotel",
    available: "On",
    hero: "Breakfast",
    allergy: "Verified",
    tags: "Eggs, dairy",
    spice: "None",
    prep: "14m",
    price: "$28",
    media: "Ready",
    ar: "Not needed",
  },
];

export const restaurantOrders = [
  { id: "FF-1048", table: "Table 7", customer: "Walk-in", status: "Preparing", time: "6m", amount: "$42.50", detail: "Butter Chicken Poutine x2, Mango Lassi x1", flag: "Allergy: nuts" },
  { id: "FF-1049", table: "Table 3", customer: "A. Patel", status: "Accepted", time: "3m", amount: "$31.00", detail: "Niagara Peach Salad, Americano", flag: "Vegetarian" },
  { id: "FF-1050", table: "Pickup", customer: "M. Chen", status: "Ready", time: "12m", amount: "$54.00", detail: "Toronto Smash Tacos x3", flag: "Rush" },
  { id: "FF-1051", table: "Table 12", customer: "Walk-in", status: "Completed", time: "28m", amount: "$18.00", detail: "Niagara Peach Salad", flag: "Review sent" },
  { id: "FF-1052", table: "Patio 2", customer: "J. Morgan", status: "Refunded", time: "48m", amount: "$-18.00", detail: "CN Tower Burger", flag: "Refund approved" },
];

export const kitchenColumns = [
  { title: "New", tone: "border-amber-300/18 bg-amber-300/[0.055]", cards: restaurantOrders.slice(1, 2) },
  { title: "Accepted", tone: "border-sky-300/18 bg-sky-300/[0.055]", cards: restaurantOrders.slice(1, 3) },
  { title: "Preparing", tone: "border-rose-300/18 bg-rose-300/[0.055]", cards: restaurantOrders.slice(0, 1) },
  { title: "Ready", tone: "border-emerald-300/18 bg-emerald-300/[0.055]", cards: restaurantOrders.slice(2, 3) },
  { title: "Completed", tone: "border-violet-300/18 bg-violet-300/[0.055]", cards: restaurantOrders.slice(3, 4) },
];

export const restaurantInsights = [
  "Mango Lassi attach rate is 31% higher when suggested after spicy mains.",
  "Table 9 QR has not scanned in 48 hours. Regenerate and reprint the code.",
  "Toronto Smash Tacos has high views but lower conversion. Test a new photo and shorter description.",
];

export const lowPerformingItems = [
  { item: "CN Tower Burger", views: 428, orders: 31, conversion: "7.2%" },
  { item: "Lakeside Falafel Bowl", views: 216, orders: 14, conversion: "6.5%" },
  { item: "Queen Street Tandoor Wrap", views: 392, orders: 22, conversion: "5.6%" },
];
