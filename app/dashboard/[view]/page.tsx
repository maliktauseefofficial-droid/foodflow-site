import DashboardExperience from "@/components/dashboard/DashboardExperience";

export function generateStaticParams() {
  return [
    "owner",
    "admin",
    "kitchen",
    "hotel",
    "audit",
    "orders",
    "reviews",
    "analytics",
    "menu",
    "settings",
  ].map((view) => ({ view }));
}

export default async function DashboardDetailPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;
  return <DashboardExperience view={view} />;
}
