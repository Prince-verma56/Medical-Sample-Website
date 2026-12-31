"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, ImagePlus, Save, Trash2, UserRound } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, Panel } from "@/components/dashboard/page-header";
import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDemo } from "@/hooks/use-demo";
import { PUBLIC_PATH } from "@/lib/constants";
import { resizeImage } from "@/lib/image";
import { validateProfile, type ProfileErrors } from "@/lib/profile";
import { actions } from "@/lib/store";
import type { Pharmacist, PharmacyProfile, PharmacyType } from "@/types/pharmacy";

type TextKey = Exclude<keyof PharmacyProfile, "pharmacist" | "type">;
type PharmacistKey = Exclude<keyof Pharmacist, "photo">;

export function ProfileEditor() {
  const { profile } = useDemo();
  const [draft, setDraft] = useState<PharmacyProfile | null>(null);
  const [errors, setErrors] = useState<ProfileErrors>({});
  const form = draft ?? profile;

  const set = (patch: Partial<PharmacyProfile>) => setDraft((d) => ({ ...(d ?? profile), ...patch }));
  const setPharmacist = (patch: Partial<Pharmacist>) => setDraft((d) => { const base = d ?? profile; return { ...base, pharmacist: { ...base.pharmacist, ...patch } }; });

  const input = (key: TextKey, label: string, props: React.ComponentProps<"input"> = {}, className?: string) => (
    <Field id={key} label={label} error={errors[key]} className={className}>
      <Input id={key} maxLength={160} {...props} value={form[key]} aria-invalid={Boolean(errors[key])} onChange={(e) => set({ [key]: e.target.value })} />
    </Field>
  );
  const pharmacistInput = (key: PharmacistKey, label: string) => (
    <Field id={`pharmacist.${key}`} label={label} error={errors[`pharmacist.${key}`]}>
      <Input id={`pharmacist.${key}`} maxLength={80} value={form.pharmacist[key]} aria-invalid={Boolean(errors[`pharmacist.${key}`])} onChange={(e) => setPharmacist({ [key]: e.target.value })} />
    </Field>
  );

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = validateProfile(form);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(first)?.focus();
      toast.error("Please fix the highlighted fields.");
      return;
    }
    actions.saveProfile(form);
    setDraft(null);
    toast.success("Profile saved", { description: "The public page now shows these details." });
  }

  async function onPhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      setPharmacist({ photo: await resizeImage(file, 320) });
    } catch {
      toast.error("That file could not be read as an image.");
    }
  }

  return (
    <form noValidate onSubmit={submit}>
      <PageHeader title="Pharmacy Profile" description="Saved changes appear on your public page straight away.">
        <Button asChild type="button" variant="outline"><Link href={PUBLIC_PATH}><ExternalLink />View public page</Link></Button>
        <Button type="submit"><Save />Save changes</Button>
      </PageHeader>
      <div className="grid grid-cols-1 gap-4">
        <Panel title="Store details">
          <div className="grid gap-4 sm:grid-cols-2">
            {input("name", "Pharmacy name")}
            <Field id="type" label="Pharmacy type">
              <Select value={form.type} onValueChange={(type) => set({ type: type as PharmacyType })}>
                <SelectTrigger id="type" className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="retail">Retail Pharmacy</SelectItem><SelectItem value="hospital">Hospital / In-patient Pharmacy</SelectItem></SelectContent>
              </Select>
            </Field>
            {input("address", "Address", {}, "sm:col-span-2")}
            {input("city", "City and state")}
            {input("phone", "Contact number", { type: "tel" })}
            {input("openingHours", "Opening hours")}
            {input("directionsUrl", "Directions link (optional)", { type: "url", placeholder: "https://maps.google.com/…", maxLength: 500 })}
          </div>
        </Panel>
        <Panel title="Drug licence" description="Demonstration data only. Verify real details against the issued licence.">
          <div className="grid gap-4 sm:grid-cols-3">
            {input("licenceNumber", "Drug licence number")}
            {input("licenceHolder", "Licence holder name")}
            {input("licenceValidUntil", "Valid until (if relevant)", { type: "date" })}
          </div>
        </Panel>
        <Panel title="Registered pharmacist">
          <div className="grid gap-5 sm:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-center gap-2">
              {form.pharmacist.photo ? (
                // eslint-disable-next-line @next/next/no-img-element -- local data URL preview
                <img src={form.pharmacist.photo} alt="Pharmacist photograph preview" className="size-32 rounded-2xl border object-cover" />
              ) : (
                <span className="grid size-32 place-items-center rounded-2xl border border-dashed bg-muted text-muted-foreground"><UserRound className="size-10" aria-label="Photo placeholder" /></span>
              )}
              <Button asChild type="button" variant="outline" size="sm">
                <label className="focus-within:ring-[3px] focus-within:ring-ring/50"><ImagePlus />Choose photo<input type="file" accept="image/*" className="sr-only" onChange={onPhoto} /></label>
              </Button>
              {form.pharmacist.photo && <Button type="button" variant="ghost" size="sm" onClick={() => setPharmacist({ photo: "" })}><Trash2 />Remove</Button>}
            </div>
            <div className="grid content-start gap-4 sm:grid-cols-2">
              {pharmacistInput("name", "Full name")}
              {pharmacistInput("qualification", "Qualification")}
              {pharmacistInput("registrationNumber", "Pharmacist registration number")}
              {pharmacistInput("designation", "Professional designation")}
            </div>
          </div>
        </Panel>
        <div className="flex flex-wrap justify-end gap-2">
          {draft && <Button type="button" variant="outline" onClick={() => { setDraft(null); setErrors({}); }}>Discard changes</Button>}
          <Button type="submit"><Save />Save changes</Button>
        </div>
      </div>
    </form>
  );
}
