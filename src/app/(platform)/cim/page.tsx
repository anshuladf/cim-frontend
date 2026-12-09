import type { Metadata } from "next";
import { CimLandingView } from "@/features/cim";

export const metadata: Metadata = { title: "Competition Intelligence" };

export default function CimPage() {
  return <CimLandingView />;
}
