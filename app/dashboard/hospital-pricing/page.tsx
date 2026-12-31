import type { Metadata } from "next";
import { HospitalPricing } from "@/components/dashboard/hospital-pricing";

export const metadata: Metadata = { title: "Hospital Pricing" };

export default function Page() {
  return <HospitalPricing />;
}
