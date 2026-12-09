// Public surface of the CIM feature. Routes and other features import from
// here, never from internal folders.
export { CimLandingView } from "./views/CimLandingView";
export { CimDashboardView } from "./views/CimDashboardView";
export { fetchDashboardOverview } from "./services/cim-dashboard.service";
export { DEMO_WORKSPACE_ID } from "./constants/cim.constants";
export type { CimWorkspace, DirectoryBrand, Platform, DateRange, BuildType } from "./types/cim.types";
export type { CimDashboardData, DashboardOverview } from "./types/dashboard.types";
