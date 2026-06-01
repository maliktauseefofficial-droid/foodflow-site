import DashboardExperience from "@/components/dashboard/DashboardExperience";

const restaurantViewMap: Record<string, string> = {
  tables: "restaurant-tables",
  menu: "restaurant-menu",
  orders: "restaurant-orders",
  kitchen: "restaurant-kitchen",
  reviews: "restaurant-reviews",
  revenue: "restaurant-revenue",
};

export function generateStaticParams() {
  return Object.keys(restaurantViewMap).map((restaurantView) => ({ restaurantView }));
}

export default async function RestaurantDashboardDetailPage({
  params,
}: {
  params: Promise<{ restaurantView: string }>;
}) {
  const { restaurantView } = await params;
  return <DashboardExperience view={restaurantViewMap[restaurantView] ?? "owner"} />;
}
