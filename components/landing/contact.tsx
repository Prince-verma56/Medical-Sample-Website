"use client";

import Image from "next/image";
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
import pillStrips from "@/public/images/pill-strips.jpg";

const WALKTHROUGH = ["See the sample public page on your own phone", "Try adding a medicine and publishing an update", "Discuss what details your pharmacy would show", "Ask about setup and ongoing maintenance"];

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
    <Section id="contact" soft eyebrow="Contact" title="Request a walkthrough." description="Tell us about your store. This form is a demonstration and does not send anything yet.">
      <div className="reveal grid grid-cols-1 overflow-clip rounded-3xl border bg-card shadow-lg shadow-teal-900/10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative isolate flex flex-col justify-end overflow-clip p-6 text-slate-800 sm:p-10">
          <div className="parallax absolute inset-0 -z-20"><Image src={pillStrips} alt="" fill sizes="(min-width: 1024px) 480px, 100vw" placeholder="blur" className="object-cover" /></div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-white via-white/90 to-teal-50/40" />
          <h3 className="pt-20 text-2xl font-bold text-slate-900">What a walkthrough covers</h3>
          <ul className="mt-5 grid gap-3 text-sm leading-6">
            {WALKTHROUGH.map((item) => <li key={item} className="flex gap-3"><CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{item}</li>)}
          </ul>
        </div>
        <div className="p-5 sm:p-8">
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
      </div>
    </Section>
  );
}
