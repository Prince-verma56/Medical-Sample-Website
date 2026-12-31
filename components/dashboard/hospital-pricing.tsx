"use client";

import { useState } from "react";
import { Building2, Info, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { PageHeader, Panel } from "@/components/dashboard/page-header";
import { PricingDialog } from "@/components/dashboard/pricing-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDemo } from "@/hooks/use-demo";
import { formatMoney } from "@/lib/format";
import { actions } from "@/lib/store";
import type { PharmacyType, PricingRow } from "@/types/pharmacy";

export function HospitalPricing() {
  const { profile, pricing, settings } = useDemo();
  const [editing, setEditing] = useState<{ row?: PricingRow } | null>(null);
  const [deleting, setDeleting] = useState<PricingRow | null>(null);
  const hospital = profile.type === "hospital";

  const rowActions = (row: PricingRow) => (
    <span className="inline-flex gap-1">
      <Button variant="ghost" size="icon" aria-label={`Edit ${row.brand}`} onClick={() => setEditing({ row })}><Pencil /></Button>
      <Button variant="ghost" size="icon" aria-label={`Delete ${row.brand}`} onClick={() => setDeleting(row)}><Trash2 className="text-destructive" /></Button>
    </span>
  );

  return (
    <>
      <PageHeader title="Hospital Pricing Disclosure" description="Optional module for applicable hospital / in-patient pharmacies.">
        {hospital && <Button onClick={() => setEditing({})}><Plus />Add pricing row</Button>}
      </PageHeader>

      <Panel title="Demo pharmacy profile" description="Choose the type to see how the module behaves. This also updates the public page.">
        <Tabs value={profile.type} onValueChange={(type) => actions.saveProfile({ ...profile, type: type as PharmacyType })}>
          <TabsList className="h-auto w-full flex-col sm:w-fit sm:flex-row">
            <TabsTrigger value="retail" className="w-full py-2 sm:px-4">Retail Pharmacy</TabsTrigger>
            <TabsTrigger value="hospital" className="w-full py-2 sm:px-4">Hospital / In-patient Pharmacy</TabsTrigger>
          </TabsList>
        </Tabs>
        <p className="mt-3 flex gap-2 text-xs leading-5 text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" aria-hidden />Legal applicability and the required disclosure format must be verified against the operative official direction and confirmed with the relevant Drug Inspector.</p>
      </Panel>

      <div className="mt-4">
        {!hospital ? (
          <EmptyState icon={Building2} title="Not applicable to this profile" description="This additional hospital-specific module is not applicable under the configured Retail Pharmacy demo profile. Switch the type above to preview it." />
        ) : (
          <>
            <label className="mb-4 flex items-center justify-between gap-3 rounded-2xl border bg-card p-4 text-sm font-medium">
              Show pricing on the public page
              <Switch checked={settings.showPricing} onCheckedChange={(showPricing) => actions.saveSettings({ showPricing })} />
            </label>
            {!pricing.length ? (
              <EmptyState icon={Building2} title="No pricing rows" description="Add the first medicine pricing entry."><Button onClick={() => setEditing({})}><Plus />Add pricing row</Button></EmptyState>
            ) : (
              <>
                <div className="hidden overflow-hidden rounded-2xl border bg-card xl:block">
                  <Table>
                    <TableHeader className="bg-muted/60">
                      <TableRow>{["Manufacturer", "Brand Name", "Generic Medicine Name", "PTR (Price to Retailer)", "PTC (Price to Consumer)", "Difference (PTC − PTR)"].map((h) => <TableHead key={h} className="px-3 whitespace-normal">{h}</TableHead>)}<TableHead><span className="sr-only">Actions</span></TableHead></TableRow>
                    </TableHeader>
                    <TableBody>
                      {pricing.map((r) => (
                        <TableRow key={r.id}>
                          <TableCell className="px-3 whitespace-normal">{r.manufacturer}</TableCell>
                          <TableCell className="px-3 font-medium">{r.brand}</TableCell>
                          <TableCell className="px-3 whitespace-normal">{r.generic}</TableCell>
                          <TableCell className="px-3 tabular-nums">{formatMoney(r.ptr)}</TableCell>
                          <TableCell className="px-3 tabular-nums">{formatMoney(r.ptc)}</TableCell>
                          <TableCell className="px-3 tabular-nums">{formatMoney(r.ptc - r.ptr)}</TableCell>
                          <TableCell className="text-right">{rowActions(r)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <ul className="grid gap-3 md:grid-cols-2 xl:hidden">
                  {pricing.map((r) => (
                    <li key={r.id} className="rounded-2xl border bg-card p-4">
                      <div className="flex items-start justify-between gap-2"><div><p className="font-semibold">{r.brand}</p><p className="text-sm text-muted-foreground">{r.generic} · {r.manufacturer}</p></div>{rowActions(r)}</div>
                      <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
                        {([["PTR", r.ptr], ["PTC", r.ptc], ["Difference", r.ptc - r.ptr]] as const).map(([label, value]) => <div key={label} className="rounded-lg bg-muted p-2"><dt className="text-xs text-muted-foreground">{label}</dt><dd className="font-medium tabular-nums">{formatMoney(value)}</dd></div>)}
                      </dl>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">The difference is a simple calculation (PTC − PTR). It is not a government-prescribed margin.</p>
              </>
            )}
          </>
        )}
      </div>

      <PricingDialog open={editing !== null} row={editing?.row} onOpenChange={(open) => !open && setEditing(null)} />
      <ConfirmDialog open={deleting !== null} title="Delete this pricing row?" description={`${deleting?.brand ?? ""} will be removed, including from the public page.`} confirmLabel="Delete"
        onOpenChange={(open) => !open && setDeleting(null)}
        onConfirm={() => { if (deleting) { actions.deletePricing(deleting.id); toast.success("Pricing row deleted"); } }} />
    </>
  );
}
