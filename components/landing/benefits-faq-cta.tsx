import Image from "next/image";
import blisters from "@/public/images/blister-packs.jpg";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Calendar, HealthcareIt, ICertificatePaper, Medicines, Pharmacy, QrCode } from "healthicons-react/outline";
import { Section, SHEET, SOFT } from "@/components/landing/section";
import { Button } from "@/components/ui/button";
import { PUBLIC_PATH } from "@/lib/constants";
import { cn } from "@/lib/utils";

const BENEFITS = [
  [Pharmacy, "Professional digital presence", "Your own pharmacy page that looks credible on any phone."],
  [ICertificatePaper, "Accessible pharmacy information", "Address, hours, licence and pharmacist details in one link."],
  [Medicines, "Easier stock management", "Search, edit and track low stock without a register."],
  [Calendar, "Simple weekly updates", "Review what changed and publish with a confirmation."],
  [QrCode, "Better customer access", "A counter QR code takes customers straight to your details."],
  [HealthcareIt, "Technical maintenance handled", "We look after the website so you can look after the counter."],
] as const;

export function Benefits() {
  return (
    <section id="benefits" aria-label="Benefits" className="relative overflow-clip bg-white pt-2 pb-24 sm:pb-32">
      <div className="group flex [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
        <div className="marquee flex w-max motion-reduce:w-full">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className={`flex shrink-0 gap-4 pr-4 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center ${copy ? "motion-reduce:hidden" : ""}`}>
              {BENEFITS.map(([Icon, title, text]) => (
                <li key={title} className="flex w-72 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-primary"><Icon className="size-8" aria-hidden /></span>
                  <span><span className="block text-sm font-bold">{title}</span><span className="block text-xs leading-5 text-slate-600">{text}</span></span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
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
    <Section id="faq" side eyebrow="FAQ" title="Questions owners ask us." description="Straight answers about what you manage, what we handle and what stays your responsibility.">
      <div className="reveal grid gap-3">
        {FAQS.map(([question, answer]) => (
          <details key={question} name="faq" className="faq group rounded-2xl border border-slate-200/80 bg-white px-5 transition-colors hover:border-teal-300 open:border-teal-300 open:bg-teal-50/50">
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
    <section className={cn(SHEET, SOFT, "pb-10 sm:pb-12")}>
      <div className="ink relative isolate mx-auto max-w-6xl overflow-clip rounded-3xl border px-4 py-16 text-center sm:px-6 sm:py-24">
        <div className="parallax absolute inset-0 -z-20">
          <Image src={blisters} alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" placeholder="blur" className="object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-white/90 md:bg-transparent md:bg-[radial-gradient(60%_95%_at_50%_50%,rgba(255,255,255,0.98)_50%,rgba(255,255,255,0.3)_100%)]" />
        <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-4xl">Ready to Give Your Pharmacy a Digital Identity?</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-700">Explore the live demonstration first. Open the sample pharmacy, try the dashboard and see what your customers would see.</p>
        <Button asChild size="lg" className="mt-8 h-12 rounded-xl px-7 text-base"><Link href={PUBLIC_PATH}>Explore Pharmacy Demo <ArrowRight /></Link></Button>
      </div>
    </section>
  );
}
