import Link from "next/link";
import { ArrowRight, LayoutDashboard, Sparkles } from "lucide-react";
import { ProductPreview } from "@/components/landing/product-preview";
import { Button } from "@/components/ui/button";
import { PUBLIC_PATH } from "@/lib/constants";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pt-14 pb-16 text-center sm:px-6 sm:pt-24 sm:pb-24">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(15,118,110,0.10),transparent_70%),radial-gradient(40%_40%_at_80%_20%,rgba(37,99,235,0.07),transparent_70%)]" />
      <p className="inline-flex animate-rise items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-xs font-medium text-primary shadow-xs sm:text-sm">
        <Sparkles className="size-3.5" aria-hidden />Digital Solutions for Modern Pharmacies
      </p>
      <h1 className="mx-auto mt-6 max-w-4xl animate-rise text-4xl font-semibold tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-7xl">
        Your Pharmacy Deserves a <span className="bg-gradient-to-r from-primary to-brand-blue bg-clip-text text-transparent">Digital Identity.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl animate-rise text-base leading-7 text-muted-foreground [animation-delay:160ms] sm:text-lg">
        One professional platform for your pharmacy website, licence information, pharmacist profile, medicine stock updates and customer-facing QR access.
      </p>
      <div className="mt-8 flex animate-rise flex-col justify-center gap-3 [animation-delay:240ms] sm:flex-row">
        <Button asChild size="lg" className="h-12 px-7 text-base"><Link href={PUBLIC_PATH}>Explore Live Demo <ArrowRight /></Link></Button>
        <Button asChild size="lg" variant="outline" className="h-12 bg-card px-7 text-base"><Link href="/dashboard"><LayoutDashboard />View Admin Dashboard</Link></Button>
      </div>
      <ProductPreview />
    </section>
  );
}
