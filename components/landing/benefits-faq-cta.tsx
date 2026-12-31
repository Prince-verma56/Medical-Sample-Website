import Link from "next/link";
import { ArrowRight, CalendarCheck, Globe, Info, PackageCheck, Plus, Users, Wrench } from "lucide-react";
import { Section } from "@/components/landing/section";
import { Button } from "@/components/ui/button";
import { PUBLIC_PATH } from "@/lib/constants";

const BENEFITS = [
  [Globe, "Professional digital presence", "Your own pharmacy page that looks credible on any phone."],
  [Info, "Accessible pharmacy information", "Address, hours, licence and pharmacist details in one link."],
  [PackageCheck, "Easier stock management", "Search, edit and track low stock without a register."],
  [CalendarCheck, "Simple weekly updates", "Review what changed and publish with a confirmation."],
  [Users, "Better customer access", "A counter QR code takes customers straight to your details."],
  [Wrench, "Technical maintenance handled", "We look after the website so you can look after the counter."],
] as const;

export function Benefits() {
  return (
    <Section eyebrow="Benefits" title="Built around how pharmacy owners work.">
      <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map(([Icon, title, text]) => (
          <li key={title} data-reveal className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border bg-card text-primary"><Icon className="size-5" aria-hidden /></span>
            <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const FAQS = [
  ["Do I need technical knowledge?", "No. If you can use a smartphone, you can update medicines and publish. We handle the website setup."],
  ["Can I update my medicine stock?", "Yes. Add, edit or mark medicines unavailable in the dashboard, then publish a weekly snapshot."],
  ["Will my pharmacy get its own website?", "Yes, a public pharmacy page with your details. A custom domain can be discussed as part of setup."],
  ["How does the QR code work?", "The QR code holds the web address of your public page. A customer scans it with their phone camera and the page opens. The standee does not need reprinting when stock changes."],
  ["Can my existing website be improved?", "We can review it and either add the pharmacy information pages or rebuild it, depending on what it runs on."],
  ["Is hospital pricing disclosure included?", "It is an optional module for applicable hospital / in-patient pharmacies. Ordinary retail stores do not need it switched on. Please confirm applicability with the relevant authority."],
  ["Who manages website maintenance?", "PharmaProfile looks after technical maintenance. You remain responsible for the accuracy of the information you publish."],
] as const;

export function Faq() {
  return (
    <Section id="faq" className="bg-card" eyebrow="FAQ" title="Questions owners ask us.">
      <div className="mx-auto max-w-3xl divide-y rounded-2xl border bg-background">
        {FAQS.map(([question, answer]) => (
          <details key={question} className="group px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium [&::-webkit-details-marker]:hidden">
              {question}<Plus className="size-4 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden />
            </summary>
            <p className="pb-5 text-sm leading-6 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function FinalCta() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div data-reveal className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-900 px-6 py-14 text-center text-white sm:py-20">
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Ready to Give Your Pharmacy a Digital Identity?</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">Explore the live demonstration first. Open the sample pharmacy, try the dashboard and see what your customers would see.</p>
        <Button asChild size="lg" className="mt-8 h-12 bg-white px-7 text-base text-slate-900 hover:bg-slate-100"><Link href={PUBLIC_PATH}>Explore Pharmacy Demo <ArrowRight /></Link></Button>
      </div>
    </section>
  );
}
