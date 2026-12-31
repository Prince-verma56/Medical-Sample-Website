"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { actions } from "@/lib/store";
import type { PricingRow } from "@/types/pharmacy";

const FIELDS = [
  ["manufacturer", "Manufacturer"],
  ["brand", "Brand name"],
  ["generic", "Generic medicine name"],
  ["ptr", "PTR (₹)"],
  ["ptc", "PTC (₹)"],
] as const;

function PricingForm({ row, onDone }: { row?: PricingRow; onDone: () => void }) {
  const [form, setForm] = useState({
    manufacturer: row?.manufacturer ?? "", brand: row?.brand ?? "", generic: row?.generic ?? "",
    ptr: row ? String(row.ptr) : "", ptc: row ? String(row.ptc) : "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    for (const [key] of FIELDS) if (!form[key].trim()) next[key] = "This field is required.";
    for (const key of ["ptr", "ptc"] as const) if (!next[key] && !(Number(form[key]) > 0)) next[key] = "Enter an amount above 0.";
    setErrors(next);
    if (Object.keys(next).length) return;
    actions.savePricing({ manufacturer: form.manufacturer.trim(), brand: form.brand.trim(), generic: form.generic.trim(), ptr: Number(form.ptr), ptc: Number(form.ptc) }, row?.id);
    toast.success(row ? "Pricing updated" : "Pricing row added");
    onDone();
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {FIELDS.map(([key, label]) => (
        <Field key={key} id={`price-${key}`} label={label} error={errors[key]} className={key === "manufacturer" ? "sm:col-span-2" : undefined}>
          <Input id={`price-${key}`} value={form[key]} aria-invalid={Boolean(errors[key])} {...(key.startsWith("pt") ? { type: "number", inputMode: "decimal" as const, min: 0, step: "0.01" } : { maxLength: 80 })}
            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} />
        </Field>
      ))}
      <DialogFooter className="sm:col-span-2">
        <Button type="button" variant="outline" onClick={onDone}>Cancel</Button>
        <Button type="submit">{row ? "Save changes" : "Add row"}</Button>
      </DialogFooter>
    </form>
  );
}

export function PricingDialog({ open, row, onOpenChange }: { open: boolean; row?: PricingRow; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{row ? "Edit pricing row" : "Add pricing row"}</DialogTitle>
          <DialogDescription>Sample hospital pharmacy pricing information.</DialogDescription>
        </DialogHeader>
        <PricingForm row={row} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
