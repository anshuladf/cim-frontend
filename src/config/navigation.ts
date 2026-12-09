// Primary navigation for the platform header.
//
// Add a module by giving its item an `href` (and the route prefixes it owns in
// `match`). Items without an href render as inert menu entries until their
// module exists.

export interface NavItem {
  label: string;
  href?: string;
  /** Route prefixes that mark this item (and its group) as active. */
  match?: readonly string[];
}

export interface NavGroup {
  label: string;
  items: readonly NavItem[];
}

export const PRIMARY_NAV: readonly NavGroup[] = [
  {
    label: "Strategise",
    items: [
      { label: "Competition Analysis", href: "/cim", match: ["/cim"] },
      { label: "Category SOV" },
      { label: "Content Inspiration" },
      { label: "Brand Analysis" },
      { label: "4V Dashboard" },
    ],
  },
  {
    label: "Discover",
    items: [
      { label: "Influencer Search" },
      { label: "Most Used Creators" },
      { label: "Influencer Roster" },
      { label: "Affiliate Roster" },
      { label: "Plan Validation" },
    ],
  },
  {
    label: "Ready To Deploy",
    items: [{ label: "Micro Nano Activation" }, { label: "Glow Up Academy" }],
  },
  {
    label: "Execution",
    items: [{ label: "Video Analysis" }, { label: "Live Reporting" }, { label: "Reporting Overview" }, { label: "My Plans" }],
  },
];

export function isItemActive(item: NavItem, pathname: string): boolean {
  return (item.match ?? []).some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
