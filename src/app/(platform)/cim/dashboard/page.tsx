import type { Metadata } from "next";
import { CimDashboardView, DEMO_WORKSPACE_ID, fetchDashboardOverview } from "@/features/cim";

export const metadata: Metadata = { title: "CIM Dashboard" };

// Fetch the overview on every request (never bake API data into the build).
export const dynamic = "force-dynamic";

export default async function CimDashboardPage() {
  // Only the small overview (header, brands, filter ratios) is fetched here, so
  // the page responds quickly. Each section then loads its own part in the
  // browser, in parallel. When the API needs the user's session, forward it:
  //   const cookie = (await cookies()).toString();          // from "next/headers"
  //   fetchDashboardOverview(id, { headers: { cookie } });
  const workspaceId = DEMO_WORKSPACE_ID;
  const overview = await fetchDashboardOverview(workspaceId);
  return <CimDashboardView workspaceId={workspaceId} initialOverview={overview} />;
}
