import DashboardExperience from "@/components/dashboard/DashboardExperience";

const hotelViewMap: Record<string, string> = {
  rooms: "hotel-rooms",
  "room-service": "hotel-room-service",
  concierge: "hotel-concierge",
  partners: "hotel-partners",
  commissions: "hotel-commissions",
};

export function generateStaticParams() {
  return Object.keys(hotelViewMap).map((hotelView) => ({ hotelView }));
}

export default async function HotelDashboardDetailPage({
  params,
}: {
  params: Promise<{ hotelView: string }>;
}) {
  const { hotelView } = await params;
  return <DashboardExperience view={hotelViewMap[hotelView] ?? "hotel"} />;
}
