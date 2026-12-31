"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, Menu, Settings } from "lucide-react";
import { Calendar, ChartBar, Hospital, Medicines, Pharmacy, QrCode } from "healthicons-react/outline";
import { Logo } from "@/components/shared/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useDemo, useHydrated } from "@/hooks/use-demo";
import { PUBLIC_PATH } from "@/lib/constants";
import { initials } from "@/lib/format";
import { getPendingChanges } from "@/lib/inventory";
import { cn } from "@/lib/utils";

const NAV: [string, string, React.ComponentType<{ className?: string }>][] = [
  ["Overview", "/dashboard", ChartBar],
  ["Pharmacy Profile", "/dashboard/profile", Pharmacy],
  ["Medicine Inventory", "/dashboard/inventory", Medicines],
  ["Weekly Stock Updates", "/dashboard/weekly-updates", Calendar],
  ["QR Code", "/dashboard/qr-code", QrCode],
  ["Hospital Pricing", "/dashboard/hospital-pricing", Hospital],
  ["Settings", "/dashboard/settings", Settings],
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const { profile, medicines, published, settings } = useDemo();
  const pending = hydrated ? getPendingChanges(medicines, published, settings.lowStockThreshold).length : 0;

  return (
    <div className="flex h-full flex-col">
      <Link href="/" onClick={onNavigate} className="flex h-16 shrink-0 items-center border-b px-5"><Logo /></Link>
      <nav aria-label="Dashboard" className="flex-1 overflow-y-auto p-3">
        <ul className="grid gap-1">
          {NAV.map(([label, href, Icon]) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link href={href} onClick={onNavigate} aria-current={active ? "page" : undefined}
                  className={cn("group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:translate-x-0.5", active ? "bg-teal-50 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
                  <Icon className="size-5 transition-transform group-hover:scale-110" />
                  <span className="flex-1">{label}</span>
                  {href.endsWith("weekly-updates") && pending > 0 && (
                    <span className="rounded-full bg-amber-100 px-1.5 text-xs text-amber-800" aria-label={`${pending} unpublished changes`}>{pending}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href={PUBLIC_PATH} onClick={onNavigate} className="mt-4 flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-medium hover:border-primary/50">
          <ExternalLink className="size-4 text-primary" aria-hidden />View public page
        </Link>
      </nav>
      <div className="flex items-center gap-3 border-t p-4">
        <Avatar><AvatarFallback className="bg-primary text-xs font-semibold text-white">{initials(profile.name) || "P"}</AvatarFallback></Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{profile.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><i className="size-1.5 rounded-full bg-warning" aria-hidden />Demo Mode</p>
        </div>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();

  return (
    <div data-print-reset className="min-h-dvh lg:pl-64">
      <aside data-print-hide className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card lg:block"><SidebarContent /></aside>
      <header data-print-hide className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b bg-card/90 px-4 backdrop-blur lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild><Button variant="outline" size="icon" aria-label="Open dashboard menu"><Menu /></Button></SheetTrigger>
          <SheetContent side="left" className="w-72 gap-0 p-0" showCloseButton={false}>
            <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
            <SheetDescription className="sr-only">Choose a dashboard section</SheetDescription>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <Logo />
        <Button asChild variant="ghost" size="icon" aria-label="View public page"><Link href={PUBLIC_PATH}><ExternalLink /></Link></Button>
      </header>
      <main data-print-reset className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {!hydrated && (
          <div aria-busy="true" aria-label="Loading dashboard" className="grid gap-4">
            <Skeleton className="h-12 w-64" />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-28" />)}</div>
            <Skeleton className="h-80" />
          </div>
        )}
        {/* Pages stay in the tree for Next.js prerendering; hidden until browser data is loaded. */}
        <div hidden={!hydrated}>{children}</div>
      </main>
    </div>
  );
}
