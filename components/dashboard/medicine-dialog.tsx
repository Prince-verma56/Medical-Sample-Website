"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { CATEGORIES } from "@/lib/constants";
import { actions } from "@/lib/store";
import type { Medicine } from "@/types/pharmacy";

type TextKey = "name" | "brand" | "generic" | "strength";

function MedicineForm({ medicine, onDone }: { medicine?: Medicine; onDone: () => void }) {
  const [form, setForm] = useState({
    name: medicine?.name ?? "", brand: medicine?.brand ?? "", generic: medicine?.generic ?? "", strength: medicine?.strength ?? "",
    category: medicine?.category ?? CATEGORIES[0], quantity: medicine ? String(medicine.quantity) : "", unavailable: medicine?.unavailable ?? false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    const text = { name: form.name.trim(), brand: form.brand.trim(), generic: form.generic.trim(), strength: form.strength.trim() };
    for (const [key, value] of Object.entries(text)) if (!value) next[key] = "This field is required.";
    const quantity = Number(form.quantity);
    if (form.quantity.trim() === "" || !Number.isInteger(quantity) || quantity < 0 || quantity > 100000) next.quantity = "Enter a whole number from 0 to 100000.";
    setErrors(next);
    if (Object.keys(next).length) return;
    actions.saveMedicine({ ...text, category: form.category, quantity, unavailable: form.unavailable }, medicine?.id);
    toast.success(medicine ? "Medicine updated" : "Medicine added", { description: "Publish a weekly update to show it on the public page." });
    onDone();
  }

  const textField = (key: TextKey, label: string, placeholder: string) => (
    <Field id={`med-${key}`} label={label} error={errors[key]}>
      <Input id={`med-${key}`} value={form[key]} placeholder={placeholder} maxLength={80} aria-invalid={Boolean(errors[key])} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} />
    </Field>
  );

  return (
    <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {textField("name", "Medicine name", "e.g. Paracetamol Tablets")}
      {textField("brand", "Brand name", "e.g. Febrocet")}
      {textField("generic", "Generic name", "e.g. Paracetamol")}
      {textField("strength", "Strength / pack", "e.g. 500 mg")}
      <Field id="med-category" label="Category">
        <Select value={form.category} onValueChange={(category) => setForm((f) => ({ ...f, category }))}>
          <SelectTrigger id="med-category" className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
        </Select>
      </Field>
      <Field id="med-quantity" label="Quantity" error={errors.quantity}>
        <Input id="med-quantity" type="number" inputMode="numeric" min={0} value={form.quantity} aria-invalid={Boolean(errors.quantity)} onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))} />
      </Field>
      <label className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm sm:col-span-2">
        <span><span className="block font-medium">Mark as currently unavailable</span><span className="text-muted-foreground">Overrides the quantity on the public page.</span></span>
        <Switch checked={form.unavailable} onCheckedChange={(unavailable) => setForm((f) => ({ ...f, unavailable }))} />
      </label>
      <DialogFooter className="sm:col-span-2">
        <Button type="button" variant="outline" onClick={onDone}>Cancel</Button>
        <Button type="submit">{medicine ? "Save changes" : "Add medicine"}</Button>
      </DialogFooter>
    </form>
  );
}

export function MedicineDialog({ open, medicine, onOpenChange }: { open: boolean; medicine?: Medicine; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{medicine ? "Edit medicine" : "Add medicine"}</DialogTitle>
          <DialogDescription>Inventory details only. Do not enter patient or prescription information.</DialogDescription>
        </DialogHeader>
        <MedicineForm medicine={medicine} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
