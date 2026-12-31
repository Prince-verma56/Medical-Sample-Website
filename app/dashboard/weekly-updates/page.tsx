import type { Metadata } from "next";
import { WeeklyUpdates } from "@/components/dashboard/weekly-updates";

export const metadata: Metadata = { title: "Weekly Stock Updates" };

export default function Page() {
  return <WeeklyUpdates />;
}
