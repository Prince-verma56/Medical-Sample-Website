"use client";

import Link from "next/link";
import { useState } from "react";
import { Ban, Check, Minus, MoreHorizontal, PackageSearch, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { MedicineDialog } from "@/components/dashboard/medicine-dialog";
import { PageHeader } from "@/components/dashboard/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDemo } from "@/hooks/use-demo";
import { CATEGORIES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { countByStatus, filterInventory, getPendingChanges, STATUS_LABEL, toPublished, type InventoryFilter } from "@/lib/inventory";
import { actions } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { Medicine } from "@/types/pharmacy";

function Quantity({ medicine }: { medicine: Medicine }) {
  const set = (value: number) => actions.patchMedicine(medicine.id, { quantity: Math.min(100000, Math.max(0, value)) });
  const commit = (input: HTMLInputElement) => {
    const value = Number(input.value);
    if (input.value.trim() === "" || !Number.isInteger(value) || value < 0) {
      input.value = String(medicine.quantity);
      toast.error("Quantity must be a whole number, 0 or more.");
    } else if (value !== medicine.quantity) set(value);
  };
  return (
    <div className="inline-flex items-center rounded-lg border bg-card">
      <Button variant="ghost" size="icon-sm" aria-label={`Decrease quantity of ${medicine.name}`} disabled={medicine.quantity <= 0} onClick={() => set(medicine.quantity - 1)}><Minus /></Button>
      <input key={medicine.quantity} defaultValue={medicine.quantity} inputMode="numeric" aria-label={`Quantity of ${medicine.name}`}
        onBlur={(e) => commit(e.currentTarget)} onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        className="h-8 w-14 bg-transparent text-center text-base tabular-nums md:text-sm" />
      <Button variant="ghost" size="icon-sm" aria-label={`Increase quantity of ${medicine.name}`} onClick={() => set(medicine.quantity + 1)}><Plus /></Button>
    </div>
  );
}

export function Inventory() {
  const { medicines, published, settings } = useDemo();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<InventoryFilter["status"]>("all");
  const [editing, setEditing] = useState<{ medicine?: Medicine } | null>(null);
  const [deleting, setDeleting] = useState<Medicine | null>(null);

  const threshold = settings.lowStockThreshold;
  const rows = medicines.map((m) => ({ ...toPublished(m, threshold), source: m }));
  const counts = countByStatus(rows);
  const results = filterInventory(rows, { query, category, status });
  const pending = getPendingChanges(medicines, published, threshold).length;
  const clear = () => { setQuery(""); setCategory("all"); setStatus("all"); };

  const rowMenu = (medicine: Medicine) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label={`Actions for ${medicine.name}`}><MoreHorizontal /></Button></DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={() => setEditing({ medicine })}><Pencil />Edit</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => { actions.patchMedicine(medicine.id, { unavailable: !medicine.unavailable }); toast.success(medicine.unavailable ? "Marked as available" : "Marked as unavailable"); }}>
          {medicine.unavailable ? <><Check />Mark as available</> : <><Ban />Mark as unavailable</>}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={() => setDeleting(medicine)}><Trash2 />Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <>
      <PageHeader title="Medicine Inventory" description={`Low stock means ${threshold} units or fewer. Change this in Settings.`}>
        <Button onClick={() => setEditing({})}><Plus />Add medicine</Button>
      </PageHeader>

      {pending > 0 && (
        <p className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {pending} change{pending > 1 ? "s are" : " is"} not yet on your public page.
          <Link href="/dashboard/weekly-updates" className="font-medium underline underline-offset-4">Review and publish</Link>
        </p>
      )}

      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {([["all", "All medicines", counts.total], ["in", "In stock", counts.in], ["low", "Low stock", counts.low], ["out", "Unavailable", counts.out]] as const).map(([value, label, count]) => (
          <button key={value} type="button" aria-pressed={status === value} onClick={() => setStatus(value)}
            className={cn("cursor-pointer rounded-xl border bg-card px-4 py-3 text-left transition-colors", status === value ? "border-primary ring-1 ring-primary" : "hover:border-primary/40")}>
            <span className="block text-2xl font-semibold tabular-nums">{count}</span><span className="text-xs text-muted-foreground">{label}</span>
          </button>
        ))}
      </div>

      <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input type="search" aria-label="Search medicines" placeholder="Search name, brand or generic" value={query} onChange={(e) => setQuery(e.target.value)} className="bg-card pl-9" />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger aria-label="Filter by category" className="w-full bg-card sm:w-48"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">All categories</SelectItem>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
        </Select>
        <Select value={status} onValueChange={(v) => setStatus(v as InventoryFilter["status"])}>
          <SelectTrigger aria-label="Filter by stock status" className="w-full bg-card sm:w-48"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">All statuses</SelectItem>{Object.entries(STATUS_LABEL).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
        </Select>
      </div>

      <p role="status" className="mb-2 text-sm text-muted-foreground">Showing {results.length} of {medicines.length}</p>

      {!results.length ? (
        <EmptyState icon={PackageSearch} title={medicines.length ? "No medicines match" : "Your inventory is empty"} description={medicines.length ? "Try a different search or filter." : "Add your first medicine to get started."}>
          {medicines.length ? <Button variant="outline" onClick={clear}>Clear filters</Button> : <Button onClick={() => setEditing({})}><Plus />Add medicine</Button>}
        </EmptyState>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-2xl border bg-card xl:block">
            <Table>
              <TableHeader className="bg-muted/60">
                <TableRow>{["Medicine Name", "Brand", "Generic Name", "Strength", "Quantity", "Stock Status", "Last Updated"].map((h) => <TableHead key={h} className="px-3">{h}</TableHead>)}<TableHead><span className="sr-only">Actions</span></TableHead></TableRow>
              </TableHeader>
              <TableBody>
                {results.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="min-w-44 px-3 py-3 font-medium whitespace-normal">{m.name}</TableCell>
                    <TableCell className="px-3">{m.brand}</TableCell>
                    <TableCell className="px-3 whitespace-normal">{m.generic}</TableCell>
                    <TableCell className="px-3 whitespace-normal">{m.strength}</TableCell>
                    <TableCell className="px-3"><Quantity medicine={m.source} /></TableCell>
                    <TableCell className="px-3"><StatusBadge status={m.status} /></TableCell>
                    <TableCell className="px-3 text-muted-foreground">{formatDate(m.source.updatedAt)}</TableCell>
                    <TableCell className="text-right">{rowMenu(m.source)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <ul className="grid gap-3 md:grid-cols-2 xl:hidden">
            {results.map((m) => (
              <li key={m.id} className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0"><p className="font-semibold">{m.name}</p><p className="text-sm text-muted-foreground">{m.brand} · {m.generic} · {m.strength}</p></div>
                  {rowMenu(m.source)}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><StatusBadge status={m.status} /><Quantity medicine={m.source} /></div>
                <p className="mt-2 text-xs text-muted-foreground">{m.category} · Updated {formatDate(m.source.updatedAt)}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      <MedicineDialog open={editing !== null} medicine={editing?.medicine} onOpenChange={(open) => !open && setEditing(null)} />
      <ConfirmDialog open={deleting !== null} title="Delete this medicine?" confirmLabel="Delete"
        description={`${deleting?.name ?? ""} ${deleting?.strength ?? ""} will be removed from your inventory. It stays on the public page until you publish.`}
        onOpenChange={(open) => !open && setDeleting(null)}
        onConfirm={() => { if (deleting) { actions.deleteMedicine(deleting.id); toast.success("Medicine deleted"); } }} />
    </>
  );
}
