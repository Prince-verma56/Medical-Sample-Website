"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { PageHeader, Panel } from "@/components/dashboard/page-header";
import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useDemo } from "@/hooks/use-demo";
import { actions } from "@/lib/store";

const VISIBILITY = [
  ["showBrand", "Brand name"],
  ["showGeneric", "Generic name"],
  ["showStrength", "Strength"],
  ["showQuantity", "Exact quantity"],
] as const;

export function SettingsView() {
  const { settings } = useDemo();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");

  function saveThreshold(input: HTMLInputElement) {
    const value = Number(input.value);
    if (!Number.isInteger(value) || value < 1 || value > 1000) {
      setError("Enter a whole number from 1 to 1000.");
      input.value = String(settings.lowStockThreshold);
      return;
    }
    setError("");
    if (value === settings.lowStockThreshold) return;
    actions.saveSettings({ lowStockThreshold: value });
    toast.success("Low-stock threshold saved");
  }

  return (
    <>
      <PageHeader title="Settings" description="Stock rules and what customers can see." />
      <div className="grid max-w-2xl gap-4">
        <Panel title="Stock status">
          <Field id="threshold" label="Low-stock threshold (units)" error={error} hint="At or below this quantity a medicine shows as Low Stock. Publish to apply it publicly.">
            <Input id="threshold" key={settings.lowStockThreshold} type="number" inputMode="numeric" min={1} defaultValue={settings.lowStockThreshold} className="max-w-40"
              onBlur={(e) => saveThreshold(e.currentTarget)} onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()} />
          </Field>
        </Panel>
        <Panel title="Public stock fields" description="Medicine name and availability status are always shown.">
          <div className="divide-y">
            {VISIBILITY.map(([key, label]) => (
              <label key={key} className="flex items-center justify-between gap-3 py-3 text-sm">
                {label}
                <Switch checked={settings[key]} onCheckedChange={(checked) => actions.saveSettings({ [key]: checked })} />
              </label>
            ))}
          </div>
        </Panel>
        <Panel title="Demo data" description="Restore the original fictional sample data in this browser.">
          <Button variant="outline" onClick={() => setConfirming(true)}><RotateCcw />Reset demo data</Button>
        </Panel>
      </div>
      <ConfirmDialog open={confirming} onOpenChange={setConfirming} title="Reset demo data?" confirmLabel="Reset"
        description="All edits to the profile, medicines, pricing and update history in this browser will be replaced with the sample data."
        onConfirm={() => { actions.reset(); toast.success("Demo data restored"); }} />
    </>
  );
}
