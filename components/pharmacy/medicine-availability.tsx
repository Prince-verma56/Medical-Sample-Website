"use client";

import { useState } from "react";
import { CalendarCheck, Info, PackageSearch, Search, X } from "lucide-react";
import { CategoryIcon } from "@/components/shared/category-icon";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { filterInventory, STATUS_LABEL, type InventoryFilter } from "@/lib/inventory";
import { cn } from "@/lib/utils";
import type { Settings, Snapshot } from "@/types/pharmacy";

export function MedicineAvailability({ snapshot, settings }: { snapshot: Snapshot; settings: Settings }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<InventoryFilter["status"]>("all");

  const fields: InventoryFilter["fields"] = ["name"];
  if (settings.showBrand) fields.push("brand");
  if (settings.showGeneric) fields.push("generic");
  if (settings.showStrength) fields.push("strength");

  const results = filterInventory(snapshot.medicines, { query, category, status, fields });
  const filtered = Boolean(query) || category !== "all" || status !== "all";
  const clear = () => { setQuery(""); setCategory("all"); setStatus("all"); };

  return (
    <section id="availability" aria-labelledby="availability-title" className="scroll-mt-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="availability-title" className="text-2xl font-semibold tracking-tight">Medicine Availability</h2>
        <p className="flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-xs font-medium"><CalendarCheck className="size-3.5 text-primary" aria-hidden />Last Updated: {formatDate(snapshot.publishedAt)}</p>
      </div>
      <p className="mt-3 flex gap-2 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs leading-5 text-blue-900">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        This is a periodically updated demonstration snapshot, not a real-time stock guarantee. Please call the store to confirm. No online ordering or medical advice is provided.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search medicines" aria-label="Search medicines" className="h-11 bg-card pl-9" />
        </div>
        <Select value={status} onValueChange={(v) => setStatus(v as InventoryFilter["status"])}>
          <SelectTrigger aria-label="Filter by availability" className="w-full bg-card data-[size=default]:h-11"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All availability</SelectItem>
            {Object.entries(STATUS_LABEL).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div role="group" aria-label="Filter by category" className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {["all", ...CATEGORIES].map((value) => (
          <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}
            className={cn("shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors", category === value ? "border-primary bg-primary text-white" : "bg-card text-muted-foreground hover:text-foreground")}>
            {value === "all" ? "All" : value}
          </button>
        ))}
      </div>

      <div className="mt-4 flex min-h-8 items-center justify-between">
        <p role="status" className="text-sm text-muted-foreground">{results.length} of {snapshot.medicines.length} medicines</p>
        {filtered && <Button variant="ghost" size="sm" onClick={clear}><X />Clear filters</Button>}
      </div>

      {results.length ? (
        <ul className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((m) => (
            <li key={m.id} className="lift flex flex-col rounded-xl border bg-card p-4">
              <div className="flex items-center gap-3"><CategoryIcon category={m.category} /><p className="font-semibold">{m.name}</p></div>
              <dl className="mt-2 mb-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm [&_dt]:text-muted-foreground">
                {settings.showBrand && <><dt>Brand</dt><dd>{m.brand}</dd></>}
                {settings.showGeneric && <><dt>Generic</dt><dd>{m.generic}</dd></>}
                {settings.showStrength && <><dt>Strength</dt><dd>{m.strength}</dd></>}
                {settings.showQuantity && <><dt>Quantity</dt><dd>{m.quantity}</dd></>}
              </dl>
              <StatusBadge status={m.status} className="mt-auto self-start" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-2">
          <EmptyState icon={PackageSearch} title="No medicines match" description="Try another name or clear the filters. You can also call the store to ask.">
            {filtered && <Button variant="outline" onClick={clear}>Clear filters</Button>}
          </EmptyState>
        </div>
      )}
    </section>
  );
}
