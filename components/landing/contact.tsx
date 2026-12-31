"use client";

import { useState } from "react";
import { CircleCheck, Loader2, Send } from "lucide-react";
import { Section } from "@/components/landing/section";
import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry, type Enquiry } from "@/lib/enquiry";
import { isPhone } from "@/lib/profile";

const EMPTY: Enquiry = { pharmacyName: "", ownerName: "", phone: "", city: "", pharmacyType: "Retail Pharmacy", message: "" };

export function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const bind = (key: keyof Enquiry) => ({
    id: key,
    name: key,
    value: form[key],
    "aria-invalid": Boolean(errors[key]),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next: typeof errors = {};
    if (!form.pharmacyName.trim()) next.pharmacyName = "Enter the pharmacy name.";
    if (!form.ownerName.trim()) next.ownerName = "Enter the owner's name.";
    if (!isPhone(form.phone)) next.phone = "Enter a valid phone number (at least 10 digits).";
    if (!form.city.trim()) next.city = "Enter your city.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    await submitEnquiry(form);
    setStatus("done");
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Request a walkthrough." description="Tell us about your store. This form is a demonstration and does not send anything yet.">
      <div data-reveal className="mx-auto max-w-2xl rounded-2xl border bg-card p-5 shadow-xl shadow-slate-900/5 sm:p-8">
        {status === "done" ? (
          <div role="status" className="py-8 text-center">
            <CircleCheck className="mx-auto size-12 text-success" aria-hidden />
            <h3 className="mt-4 text-xl font-semibold">Demo enquiry completed</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Thank you, {form.ownerName}. This is a demo interaction: no message was sent or stored. In a live setup, {form.pharmacyName}&rsquo;s enquiry would reach our team here.
            </p>
            <Button variant="outline" className="mt-6" onClick={() => { setForm(EMPTY); setStatus("idle"); }}>Fill the form again</Button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
            <Field id="pharmacyName" label="Pharmacy name" error={errors.pharmacyName}><Input {...bind("pharmacyName")} autoComplete="organization" /></Field>
            <Field id="ownerName" label="Owner name" error={errors.ownerName}><Input {...bind("ownerName")} autoComplete="name" /></Field>
            <Field id="phone" label="Phone number" error={errors.phone}><Input {...bind("phone")} type="tel" autoComplete="tel" /></Field>
            <Field id="city" label="City" error={errors.city}><Input {...bind("city")} autoComplete="address-level2" /></Field>
            <Field id="pharmacyType" label="Pharmacy type" className="sm:col-span-2">
              <Select value={form.pharmacyType} onValueChange={(pharmacyType) => setForm((f) => ({ ...f, pharmacyType }))}>
                <SelectTrigger id="pharmacyType" className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Retail Pharmacy">Retail Pharmacy</SelectItem>
                  <SelectItem value="Hospital / In-patient Pharmacy">Hospital / In-patient Pharmacy</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field id="message" label="Message (optional)" className="sm:col-span-2"><Textarea {...bind("message")} rows={4} /></Field>
            <Button type="submit" size="lg" className="sm:col-span-2" disabled={status === "sending"}>
              {status === "sending" ? <Loader2 className="animate-spin" /> : <Send />}
              {status === "sending" ? "Submitting…" : "Submit demo enquiry"}
            </Button>
          </form>
        )}
      </div>
    </Section>
  );
}
