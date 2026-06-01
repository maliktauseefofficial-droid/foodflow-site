import DashboardExperience from "@/components/dashboard/DashboardExperience";

const adminViewMap: Record<string, string> = {
  clients: "admin-clients",
  onboarding: "admin-onboarding",
  commissions: "admin-commissions",
  "system-health": "admin-system-health",
  "pilot-pipeline": "admin-pilot-pipeline",
};

export function generateStaticParams() {
  return Object.keys(adminViewMap).map((adminView) => ({ adminView }));
}

export default async function AdminDashboardDetailPage({
  params,
}: {
  params: Promise<{ adminView: string }>;
}) {
  const { adminView } = await params;
  return <DashboardExperience view={adminViewMap[adminView] ?? "admin"} />;
}
