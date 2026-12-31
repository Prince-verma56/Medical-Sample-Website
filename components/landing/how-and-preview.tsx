import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, RefreshCw } from "lucide-react";
import { Calendar, Medicines, Pharmacy, QrCode, Telemedicine } from "healthicons-react/outline";
import { CARD, ICON_TILE, Section } from "@/components/landing/section";
import { PharmacyQr } from "@/components/shared/pharmacy-qr";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { previewState } from "@/data/mock/seed";
import { PUBLIC_PATH } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { countByStatus } from "@/lib/inventory";
import pillStrips from "@/public/images/pill-strips.jpg";
import shelves from "@/public/images/shelves.jpg";

const { published, medicines, profile } = previewState;
const counts = countByStatus(published.medicines);

const STEPS = [
  { title: "We create your pharmacy's digital profile.", text: "You share your store details once. We set up the page and check the layout with you.", points: ["Licence and pharmacist details", "Address, timings and contact", "Your first medicine list"], label: "See the public page", href: PUBLIC_PATH, icon: Pharmacy },
  { title: "You manage and publish from your dashboard.", text: "Update medicines as stock moves, then publish the week's snapshot when you are ready.", points: ["Change quantities in a tap", "Review changes before publishing", "Keep an update history"], label: "Open the dashboard", href: "/dashboard", icon: Telemedicine },
  { title: "Customers scan the QR code.", text: "A standee at your counter opens your public pharmacy page on their phone. No app needed.", points: ["Works with the phone camera", "Always shows the latest publish", "Call the store in one tap"], label: "View the QR standee", href: "/dashboard/qr-code", icon: QrCode },
];

const visuals = [
  <Image key="a" src={shelves} alt="" fill sizes="(min-width: 1024px) 360px, 100vw" placeholder="blur" className="object-cover transition-transform duration-700 group-hover:scale-110" />,
  <Image key="b" src={pillStrips} alt="" fill sizes="(min-width: 1024px) 360px, 100vw" placeholder="blur" className="object-cover transition-transform duration-700 group-hover:scale-110" />,
  <div key="c" className="grid h-full place-items-center bg-teal-100"><div className="w-28 rounded-2xl bg-white p-2 shadow-lg transition-transform duration-500 group-hover:scale-110"><PharmacyQr /></div></div>,
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" soft eyebrow="How it works" title="See How It Works." description="Three steps from a shop that is only known locally to one that customers can look up on their phone.">
      <div aria-hidden className="relative mb-6 hidden grid-cols-3 lg:grid">
        <span className="draw absolute top-1/2 right-[16.6%] left-[16.6%] h-0.5 origin-left bg-gradient-to-r from-teal-500 to-blue-500" />
        {STEPS.map((step, i) => <span key={step.href} className="relative mx-auto grid size-12 place-items-center rounded-full border-4 border-[#eef6f6] bg-primary font-display font-extrabold text-white shadow-lg">{i + 1}</span>)}
      </div>
      <ol className="swipe reveal grid grid-cols-1 gap-5 lg:grid-cols-3">
        {STEPS.map(({ title, text, points, label, href, icon: Icon }, i) => (
          <li key={href} className={`${CARD} group flex flex-col overflow-clip`}>
            <div className="relative h-48 overflow-clip">
              {visuals[i]}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className={ICON_TILE}><Icon className="size-8" aria-hidden /></span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              <ul className="my-4 grid gap-2 text-sm">
                {points.map((point) => <li key={point} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{point}</li>)}
              </ul>
              <Button asChild variant="outline" className="mt-auto"><Link href={href}>{label} <ArrowRight /></Link></Button>
            </div>
          </li>
        ))}
      </ol>
      <p aria-hidden className="text-center text-xs font-medium text-slate-500 md:hidden">Swipe to see more →</p>
    </Section>
  );
}

export function DashboardPreview() {
  return (
    <Section id="dashboard-preview" eyebrow="For pharmacy owners" title="A dashboard that fits your daily routine." description="See stock health at a glance, spot what is running low and publish your weekly update. Shown with fictional sample data from the live demonstration.">
      <div className="reveal overflow-clip rounded-3xl border bg-background shadow-2xl shadow-teal-900/15">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-card px-4 py-3 sm:px-6">
          <p className="flex items-center gap-2 font-semibold"><Pharmacy className="size-6 text-primary" aria-hidden />{profile.name}</p>
          <p className="flex items-center gap-2 text-xs text-muted-foreground"><RefreshCw className="size-3.5" aria-hidden />Last published {formatDate(published.publishedAt)}</p>
        </div>
        <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="grid min-w-0 grid-cols-1 content-start gap-4">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {([["Total medicines", counts.total, "from-blue-600 to-blue-500"], ["In stock", counts.in, "from-green-700 to-green-600"], ["Low stock", counts.low, "from-amber-700 to-amber-600"], ["Out of stock", counts.out, "from-red-700 to-red-600"]] as const).map(([label, value, tone]) => (
                <div key={label} className={`rounded-2xl bg-gradient-to-br p-4 text-white ${tone}`}><dt className="text-xs">{label}</dt><dd className="mt-1 font-display text-3xl font-bold">{value}</dd></div>
              ))}
            </dl>
            <ul className="divide-y rounded-2xl border bg-card px-4 text-sm">
              {medicines.slice(0, 5).map((m, i) => (
                <li key={m.id} className="flex items-center justify-between gap-3 py-3 max-md:[&:nth-child(n+4)]:hidden">
                  <span className="min-w-0 truncate"><span className="font-medium">{m.name}</span> <span className="text-muted-foreground">{m.strength}</span></span>
                  <StatusBadge status={published.medicines[i].status} />
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-3">
            {([[Calendar, "Weekly update", "Review and publish changes", "/dashboard/weekly-updates"], [Medicines, "Inventory", "Add, edit and search medicines", "/dashboard/inventory"], [QrCode, "QR code", "Preview and print the standee", "/dashboard/qr-code"]] as const).map(([Icon, title, text, href]) => (
              <Link key={href} href={href} className="lift flex items-center gap-3 rounded-2xl border bg-card p-4">
                <Icon className="size-9 text-primary" aria-hidden />
                <span className="flex-1"><span className="block text-sm font-semibold">{title}</span><span className="block text-xs text-muted-foreground">{text}</span></span>
                <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
