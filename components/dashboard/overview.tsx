"use client";

import Link from "next/link";
import { ArrowRight, Boxes, CircleCheck, CircleSlash, Info, PackageCheck, Plus, QrCode, RefreshCw, Store, TriangleAlert } from "lucide-react";
import { PageHeader, Panel } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useDemo, useNow } from "@/hooks/use-demo";
import { CATEGORIES, PUBLIC_PATH } from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/format";
import { countByStatus, getPendingChanges, toPublished } from "@/lib/inventory";
import { profileCompletion } from "@/lib/profile";
import { cn } from "@/lib/utils";

export function Overview() {
  const { medicines, published, settings, profile } = useDemo();
  const now = useNow();
  const items = medicines.map((m) => toPublished(m, settings.lowStockThreshold));
  const counts = countByStatus(items);
  const pending = getPendingChanges(medicines, published, settings.lowStockThreshold).length;
  const completion = profileCompletion(profile);
  const overdue = now !== null && now - Date.parse(published.publishedAt) > 7 * 86_400_000;

  const kpis = [
    ["Total Medicines", counts.total, Boxes, "text-brand-blue bg-blue-50", "All entries in your inventory"],
    ["Medicines In Stock", counts.in, PackageCheck, "text-success bg-green-50", `Above ${settings.lowStockThreshold} units`],
    ["Low Stock Medicines", counts.low, TriangleAlert, "text-warning bg-amber-50", `1 to ${settings.lowStockThreshold} units`],
    ["Out of Stock Medicines", counts.out, CircleSlash, "text-destructive bg-red-50", "Zero units or marked unavailable"],
  ] as const;

  return (
    <>
      <PageHeader title="Overview" description={`Welcome back. Here is where ${profile.name} stands today.`}>
        <Button asChild variant="outline"><Link href={PUBLIC_PATH}>Public page <ArrowRight /></Link></Button>
        <Button asChild><Link href="/dashboard/weekly-updates"><RefreshCw />Publish update</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {kpis.map(([label, value, Icon, tone, hint], i) => (
          <div key={label} style={{ animationDelay: `${i * 60}ms` }} className="animate-in rounded-2xl border bg-card fill-mode-both duration-500 fade-in slide-in-from-bottom-2">
            <Link href="/dashboard/inventory" className="block h-full rounded-2xl p-4 transition-shadow hover:shadow-md sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <span className={cn("grid size-9 place-items-center rounded-lg", tone)}><Icon className="size-4" aria-hidden /></span>
                <Tooltip>
                  <TooltipTrigger asChild><span aria-label={hint}><Info className="size-4 text-slate-300" /></span></TooltipTrigger>
                  <TooltipContent>{hint}</TooltipContent>
                </Tooltip>
              </div>
              <p className="mt-3 text-3xl font-semibold tabular-nums">{value}</p>
              <p className="text-xs text-muted-foreground sm:text-sm">{label}</p>
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel title="Inventory overview" description="Current working inventory" className="lg:col-span-2">
          <div role="img" aria-label={`${counts.in} in stock, ${counts.low} low, ${counts.out} unavailable`} className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-muted">
            {([["bg-success", counts.in], ["bg-warning", counts.low], ["bg-destructive", counts.out]] as const).map(([color, value]) => <span key={color} className={color} style={{ flexGrow: value }} />)}
          </div>
          <ul className="mt-5 grid gap-3">
            {CATEGORIES.map((category) => {
              const inCategory = items.filter((m) => m.category === category);
              const available = inCategory.filter((m) => m.status !== "out").length;
              return (
                <li key={category} className="grid gap-1.5">
                  <div className="flex justify-between gap-2 text-sm"><span>{category}</span><span className="text-muted-foreground tabular-nums">{available} of {inCategory.length} available</span></div>
                  <Progress value={inCategory.length ? (available / inCategory.length) * 100 : 0} aria-label={`${category} availability`} />
                </li>
              );
            })}
          </ul>
        </Panel>

        <div className="grid grid-cols-1 content-start gap-4">
          <Panel title="Weekly stock update">
            <p className={cn("flex items-center gap-2 text-sm font-medium", pending || overdue ? "text-amber-700" : "text-green-700")}>
              {pending || overdue ? <TriangleAlert className="size-4" /> : <CircleCheck className="size-4" />}
              {pending ? `${pending} unpublished change${pending > 1 ? "s" : ""}` : overdue ? "Weekly update is due" : "Public page is up to date"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Last published {formatDateTime(published.publishedAt)}</p>
            <p className="text-sm text-muted-foreground">Next update due by {formatDate(new Date(Date.parse(published.publishedAt) + 7 * 86_400_000).toISOString())}</p>
          </Panel>
          <Panel title="Profile completion">
            <div className="flex items-center gap-3"><Progress value={completion} aria-label="Profile completion" /><span className="text-sm font-semibold tabular-nums">{completion}%</span></div>
            <Button asChild variant="link" className="mt-2 h-auto p-0"><Link href="/dashboard/profile">{completion < 100 ? "Complete your profile" : "Review profile"} <ArrowRight /></Link></Button>
          </Panel>
        </div>
      </div>

      <Panel title="Quick actions" className="mt-4">
        <div className="grid gap-2 sm:grid-cols-3">
          <Button asChild variant="outline" size="lg"><Link href="/dashboard/inventory"><Plus />Manage medicines</Link></Button>
          <Button asChild variant="outline" size="lg"><Link href="/dashboard/profile"><Store />Edit profile</Link></Button>
          <Button asChild variant="outline" size="lg"><Link href="/dashboard/qr-code"><QrCode />QR standee</Link></Button>
        </div>
      </Panel>
    </>
  );
}
