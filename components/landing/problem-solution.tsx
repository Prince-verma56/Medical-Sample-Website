import Image from "next/image";
import { ArrowRight, Check, Clock, MapPin, Phone, Search, X } from "lucide-react";
import { Doctor, Hospital, ICertificatePaper, Pharmacy, QrCode, RegisterBook, Telemedicine } from "healthicons-react/outline";
import { CARD, ICON_TILE, Section } from "@/components/landing/section";
import { PharmacyQr } from "@/components/shared/pharmacy-qr";
import { StatusBadge } from "@/components/shared/status-badge";
import { previewState } from "@/data/mock/seed";
import { countByStatus } from "@/lib/inventory";
import { cn } from "@/lib/utils";
import blisters from "@/public/images/blister-packs.jpg";

const { profile, published } = previewState;
const counts = countByStatus(published.medicines);
const SWIPE_HINT = <p aria-hidden className="text-center text-xs font-medium text-slate-500 md:hidden">Swipe to see more →</p>;

const SHIFTS = [
  ["Customers find old numbers and timings, or nothing at all.", "Your own page with the correct address, hours and phone."],
  ["Licence and pharmacist details stay framed on the shop wall.", "Credentials laid out clearly on your public page."],
  ["Availability lives in registers and memory, so every enquiry is a call.", "A searchable list with In Stock and Low Stock labels."],
  ["Nothing at the counter helps a customer find you again.", "One printed QR code that always opens your latest page."],
  ["Keeping anything online feels like a job for a developer.", "A dashboard you can run from your own phone."],
];

export function Problem() {
  return (
    <Section soft eyebrow="The challenge" title="Traditional Pharmacies Need a Better Digital Presence." description="Good neighbourhood pharmacies are trusted in person, but hard to find and check online. This is what changes.">
      <div aria-hidden className="mb-3 hidden grid-cols-[1fr_3rem_1fr] px-6 text-xs font-bold tracking-widest uppercase md:grid">
        <span className="text-slate-500">Today</span><span /><span className="text-primary">With PharmaProfile</span>
      </div>
      <ul className="swipe grid gap-3">
        {SHIFTS.map(([before, after]) => (
          <li key={before} className="reveal group grid content-start gap-3 rounded-3xl bg-white p-4 shadow-sm md:grid-cols-[1fr_3rem_1fr] md:items-center md:p-3">
            <p className="flex gap-3 px-2 py-1 text-sm leading-6 text-slate-600"><X className="mt-1 size-4 shrink-0 text-red-500" aria-label="Today:" />{before}</p>
            <span aria-hidden className="mx-auto grid size-10 rotate-90 place-items-center rounded-full border border-teal-200 text-primary transition-colors group-hover:bg-primary group-hover:text-white md:rotate-0"><ArrowRight className="size-4" /></span>
            <p className="flex gap-3 rounded-2xl bg-teal-50 p-4 text-sm leading-6 font-semibold text-teal-900"><Check className="mt-1 size-4 shrink-0 text-primary" aria-label="With PharmaProfile:" />{after}</p>
          </li>
        ))}
      </ul>
      {SWIPE_HINT}
    </Section>
  );
}

function Feature({ icon: Icon, title, text, className, children }: { icon: typeof Pharmacy; title: string; text: string; className?: string; children: React.ReactNode }) {
  return (
    <li className={cn(CARD, "group flex min-w-0 flex-col overflow-clip", className)}>
      <div className="flex gap-4 p-6">
        <span className={ICON_TILE}><Icon className="size-8" aria-hidden /></span>
        <div><h3 className="text-lg font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div>
      </div>
      {/* A small live-looking sample of what the feature produces. */}
      <div aria-hidden className="mt-auto mx-4 mb-4 flex min-h-36 flex-col justify-center gap-2 rounded-2xl bg-gradient-to-br from-teal-50 to-sky-50 p-4 text-xs">{children}</div>
    </li>
  );
}

const ROW = "flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 shadow-sm";

export function Solution() {
  return (
    <Section id="features" eyebrow="Our solution" title="Everything Your Pharmacy Needs in One Place." description="A complete digital profile the owner controls, without learning web development. Enter your details once and every part uses them.">
      <ul className="swipe reveal grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Feature icon={Pharmacy} className="lg:col-span-4" title="Public Pharmacy Website" text="A clean, mobile-first page customers reach by link or QR code.">
          <div className="rounded-xl bg-white p-3 shadow-sm">
            <p className="text-sm font-bold">{profile.name}</p>
            <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-slate-600"><span className="flex items-center gap-1"><MapPin className="size-3" />{profile.city}</span><span className="flex items-center gap-1"><Clock className="size-3" />8 AM – 10 PM</span></p>
            <div className="mt-3 flex gap-2">
              <span className="flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 font-semibold text-white"><Phone className="size-3" />Call</span>
              <span className="flex flex-1 items-center gap-1 rounded-lg border px-3 text-slate-500"><Search className="size-3" />Search medicines</span>
            </div>
          </div>
        </Feature>
        <Feature icon={ICertificatePaper} className="lg:col-span-2" title="Drug Licence Information" text="Your licence details, presented clearly.">
          <div className="rounded-xl border-2 border-dashed border-teal-300 bg-white p-4 text-center">
            <p className="text-slate-500">Drug licence (sample)</p>
            <p className="mt-1 font-mono text-sm font-semibold break-all">{profile.licenceNumber}</p>
          </div>
        </Feature>
        <Feature icon={Doctor} className="lg:col-span-2" title="Pharmacist Profile" text="Show who is behind the counter.">
          <div className={cn(ROW, "justify-start py-3")}>
            <span className="grid size-11 place-items-center rounded-full bg-primary text-white"><Doctor className="size-7" /></span>
            <span><span className="block text-sm font-bold">{profile.pharmacist.name}</span><span className="text-slate-500">{profile.pharmacist.qualification}</span></span>
          </div>
        </Feature>
        <Feature icon={RegisterBook} className="lg:col-span-4" title="Weekly Medicine Stock Updates" text="Change quantities during the week, review, then publish one dated snapshot.">
          {published.medicines.slice(1, 4).map((m) => <div key={m.id} className={ROW}><span className="truncate font-semibold">{m.name}</span><StatusBadge status={m.status} /></div>)}
        </Feature>
        <Feature icon={Telemedicine} className="lg:col-span-3" title="Pharmacy Admin Dashboard" text="Add, edit and search medicines from phone or computer.">
          <div className="grid grid-cols-3 gap-2 text-center">
            {([["In stock", counts.in, "text-green-700"], ["Low", counts.low, "text-amber-700"], ["Out", counts.out, "text-red-700"]] as const).map(([label, value, tone]) => (
              <div key={label} className="rounded-xl bg-white py-4 shadow-sm"><p className={cn("font-display text-2xl font-extrabold", tone)}>{value}</p><p className="text-slate-500">{label}</p></div>
            ))}
          </div>
        </Feature>
        <Feature icon={QrCode} className="lg:col-span-3" title="QR Code Standee" text="A ready-to-print A4 design. No reprint when stock changes.">
          <div className="mx-auto flex items-center gap-4 rounded-xl bg-white p-3 shadow-sm">
            <PharmacyQr className="w-24" />
            <p className="max-w-28 text-sm font-bold text-primary">Scan to view pharmacy information</p>
          </div>
        </Feature>
      </ul>
      {SWIPE_HINT}

      <div className={cn("reveal mt-4 grid overflow-clip rounded-3xl md:grid-cols-2", "bg-[#eef6f6]")}>
        <div className="flex gap-4 p-6 sm:p-8">
          <span className={ICON_TILE}><Hospital className="size-8" aria-hidden /></span>
          <div>
            <h3 className="text-lg font-bold">Hospital Pricing Disclosure Module</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">An optional module for applicable hospital / in-patient pharmacies, showing manufacturer, brand, generic name, PTR and PTC. It is not switched on for ordinary retail stores.</p>
          </div>
        </div>
        <div aria-hidden className="relative min-h-44 overflow-clip">
          <div className="parallax absolute inset-0"><Image src={blisters} alt="" fill sizes="(min-width: 768px) 560px, 100vw" placeholder="blur" className="object-cover" /></div>
        </div>
      </div>
    </Section>
  );
}
