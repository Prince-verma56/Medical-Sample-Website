import type { Metadata } from "next";
import { ProfileEditor } from "@/components/dashboard/profile-editor";

export const metadata: Metadata = { title: "Pharmacy Profile" };

export default function Page() {
  return <ProfileEditor />;
}
