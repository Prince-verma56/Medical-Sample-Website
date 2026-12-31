import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicProfile } from "@/components/pharmacy/public-profile";
import { DEMO_SLUG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "CityCare Medicals — Pharmacy Information (Demo)",
  description: "Sample digital pharmacy information profile with fictional demonstration data.",
};

export function generateStaticParams() {
  return [{ slug: DEMO_SLUG }];
}

export default async function PharmacyPage({ params }: PageProps<"/pharmacy/[slug]">) {
  const { slug } = await params;
  if (slug !== DEMO_SLUG) notFound();
  return <PublicProfile />;
}
