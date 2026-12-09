// Mock response for the overview endpoint (see services/cim.endpoints.ts).
// Header labels, brand identity and the ratios behind the platform / sponsorship / boosted filters.
import type { DashboardOverview } from "../../../types/dashboard.types";

export const DASHBOARD_OVERVIEW_MOCK: DashboardOverview = {
  title: "Lakmeindia Competitor Analysis",
  updatedLabel: "Updated 31 May",
  comparisonLabel: "Lakme vs 4 others",
  periodLabel: "12 months to May 2026",
  brands: [
    {
      id: "lakme",
      name: "Lakme",
      short: "LK",
      color: "#5788F1",
      primary: true,
      split: {
        ig: 0.76,
        yt: 0.24,
      },
    },
    {
      id: "maybelline",
      name: "Maybelline",
      short: "MB",
      color: "#543FBE",
      split: {
        ig: 0.69,
        yt: 0.31,
      },
    },
    {
      id: "loreal",
      name: "L'Oreal",
      short: "LO",
      color: "#79CE44",
      split: {
        ig: 0.53,
        yt: 0.47,
      },
    },
    {
      id: "dotkey",
      name: "Dot & Key Skincare",
      short: "DK",
      color: "#F09F01",
      split: {
        ig: 0.82,
        yt: 0.18,
      },
    },
    {
      id: "plum",
      name: "Plum Goodness",
      short: "PG",
      color: "#E0528B",
      split: {
        ig: 0.9,
        yt: 0.1,
      },
    },
  ],
  sponsorMix: {
    lakme: {
      sp: 0.46,
      likely: 0.22,
      org: 0.32,
    },
    maybelline: {
      sp: 0.52,
      likely: 0.18,
      org: 0.3,
    },
    loreal: {
      sp: 0.38,
      likely: 0.27,
      org: 0.35,
    },
    dotkey: {
      sp: 0.31,
      likely: 0.24,
      org: 0.45,
    },
    plum: {
      sp: 0.27,
      likely: 0.21,
      org: 0.52,
    },
  },
  boostShare: {
    lakme: 0.03,
    maybelline: 0.05,
    loreal: 0.08,
    dotkey: 0.015,
    plum: 0.01,
  },
};
