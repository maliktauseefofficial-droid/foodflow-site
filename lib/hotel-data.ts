export const hotelKpis = [
  { label: "Room QR scans", value: "143", trend: "+22% today", tone: "amber" },
  { label: "Room service", value: "43", trend: "17 breakfast", tone: "emerald" },
  { label: "Partner orders", value: "28", trend: "$2.8k routed", tone: "violet" },
  { label: "Hotel commission", value: "$198", trend: "7% rate", tone: "amber" },
  { label: "Guest requests", value: "19", trend: "6 open", tone: "rose" },
  { label: "Satisfaction", value: "4.7", trend: "guest score", tone: "emerald" },
];

export const hotelRooms = [
  { room: "412", qr: "Active", session: "Ordering", request: "Breakfast pre-order", lastScan: "4m ago", roomService: 3, breakfast: 2, rating: "4.8" },
  { room: "418", qr: "Active", session: "Concierge", request: "Niagara dinner route", lastScan: "8m ago", roomService: 1, breakfast: 0, rating: "4.6" },
  { room: "521", qr: "Active", session: "Idle", request: "None", lastScan: "32m ago", roomService: 2, breakfast: 1, rating: "4.9" },
  { room: "612", qr: "Needs print", session: "None", request: "None", lastScan: "3d ago", roomService: 0, breakfast: 0, rating: "-" },
  { room: "720", qr: "Active", session: "Feedback", request: "Delivery issue", lastScan: "18m ago", roomService: 4, breakfast: 2, rating: "3.9" },
];

export const roomServiceOrders = [
  { id: "RS-2201", room: "412", type: "Breakfast", status: "Out for delivery", vendor: "Hotel kitchen", staff: "Amina", eta: "8m", notes: "No pork. Extra coffee." },
  { id: "RS-2202", room: "418", type: "Dinner", status: "Vendor routing", vendor: "Spice Route Kitchen", staff: "Marco", eta: "24m", notes: "Guest asked for mild spice." },
  { id: "RS-2203", room: "521", type: "Snack", status: "Preparing", vendor: "Hotel kitchen", staff: "Nadia", eta: "14m", notes: "Leave at door." },
  { id: "RS-2204", room: "720", type: "Dinner", status: "Escalated", vendor: "Harbourfront Grill", staff: "Front desk", eta: "Review", notes: "Late delivery complaint." },
];

export const conciergeTasks = [
  { task: "Partner dinner referral", guest: "Room 418", route: "Spice Route Kitchen", status: "Guest messaged", escalation: "No" },
  { task: "Food trail suggestion", guest: "Room 615", route: "CN Tower + Harbourfront", status: "Ready", escalation: "No" },
  { task: "Niagara package request", guest: "Room 702", route: "Niagara View Lodge", status: "Front desk review", escalation: "Yes" },
  { task: "Blue Mountain dining", guest: "Room 521", route: "Blue Mountain Stay", status: "Sent", escalation: "No" },
];

export const hotelPartnerCommissions = [
  { partner: "Spice Route Kitchen", orders: 86, gross: "$4,920", vendorPayout: "$4,281", hotelCommission: "$344", foodflowCommission: "$295", status: "Pending" },
  { partner: "Harbourfront Grill", orders: 64, gross: "$3,760", vendorPayout: "$3,271", hotelCommission: "$263", foodflowCommission: "$226", status: "Paid" },
  { partner: "Lakeside Shawarma", orders: 43, gross: "$1,940", vendorPayout: "$1,688", hotelCommission: "$136", foodflowCommission: "$116", status: "Pending" },
  { partner: "Queen Street Tandoor", orders: 31, gross: "$1,680", vendorPayout: "$1,462", hotelCommission: "$118", foodflowCommission: "$100", status: "Paid" },
];

export const hotelInsights = [
  "Rooms 412-520 convert 62% better on breakfast pre-order prompts before 10 PM.",
  "Partner restaurant routing is strongest for Niagara visitor itinerary sessions.",
  "Room 720 should receive front desk follow-up before automated review request.",
];
