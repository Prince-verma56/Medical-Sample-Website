import type { Metadata } from "next";
import { Inventory } from "@/components/dashboard/inventory";

export const metadata: Metadata = { title: "Medicine Inventory" };

export default function Page() {
  return <Inventory />;
}
