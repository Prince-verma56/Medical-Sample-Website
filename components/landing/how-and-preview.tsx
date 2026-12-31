import Link from "next/link";
import { ArrowRight, Boxes, LayoutDashboard, QrCode, RefreshCw } from "lucide-react";
import { Section } from "@/components/landing/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { previewState } from "@/data/mock/seed";
import { PUBLIC_PATH } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { countByStatus } from "@/lib/inventory";

const STEPS = [
  ["We create your pharmacy's digital profile.", "Share your licence, pharmacist and store details. We set up your page.", "See the public page", PUBLIC_PATH],
  ["You manage and publish from your dashboard.", "Update medicines and quantities, review the changes, then publish.", "Open the dashboard", "/dashboard"],
  ["Customers scan the QR code.", "A standee at your counter opens your public pharmacy page on their phone.", "View the QR standee", "/dashboard/qr-code"],
] as const;

export function HowItWorks() {
  return (
    <Section id="how-it-works" eyebrow="How it works" title="See How It Works.">
      <ol className="relative grid gap-4 lg:grid-cols-3">
        <div aria-hidden className="absolute top-11 right-[16%] left-[16%] hidden border-t border-dashed border-primary/40 lg:block" />
        {STEPS.map(([title, text, label, href], i) => (
          <li key={href} data-reveal className="relative rounded-2xl border bg-card p-6 text-center">
            <span className="mx-auto grid size-10 place-items-center rounded-full bg-primary font-semibold text-white ring-8 ring-card">{i + 1}</span>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            <Button asChild variant="link" className="mt-3"><Link href={href}>{label} <ArrowRight /></Link></Button>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const { published, medicines, profile } = previewState;
const counts = countByStatus(published.medicines);

export function DashboardPreview() {
  return (
    <Section id="dashboard-preview" className="bg-card" eyebrow="For pharmacy owners" title="A dashboard that fits your daily routine." description="Shown with fictional sample data from the live demonstration.">
      <div data-reveal className="overflow-hidden rounded-2xl border bg-background shadow-xl shadow-slate-900/5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-card px-4 py-3 sm:px-6">
          <p className="flex items-center gap-2 font-semibold"><LayoutDashboard className="size-4 text-primary" aria-hidden />{profile.name}</p>
          <p className="flex items-center gap-2 text-xs text-muted-foreground"><RefreshCw className="size-3.5" aria-hidden />Last published {formatDate(published.publishedAt)}</p>
        </div>
        <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="grid min-w-0 grid-cols-1 content-start gap-4">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {([["Total medicines", counts.total], ["In stock", counts.in], ["Low stock", counts.low], ["Out of stock", counts.out]] as const).map(([label, value]) => (
                <div key={label} className="rounded-xl border bg-card p-4"><dt className="text-xs text-muted-foreground">{label}</dt><dd className="mt-1 text-2xl font-semibold">{value}</dd></div>
              ))}
            </dl>
            <ul className="divide-y rounded-xl border bg-card px-4 text-sm">
              {medicines.slice(0, 5).map((m, i) => (
                <li key={m.id} className="flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0 truncate"><span className="font-medium">{m.name}</span> <span className="text-muted-foreground">{m.strength}</span></span>
                  <StatusBadge status={published.medicines[i].status} />
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-3">
            {([[RefreshCw, "Weekly update", "Review and publish changes", "/dashboard/weekly-updates"], [Boxes, "Inventory", "Add, edit and search medicines", "/dashboard/inventory"], [QrCode, "QR code", "Preview and print the standee", "/dashboard/qr-code"]] as const).map(([Icon, title, text, href]) => (
              <Link key={href} href={href} className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/50">
                <Icon className="size-5 text-primary" aria-hidden />
                <span className="flex-1"><span className="block text-sm font-medium">{title}</span><span className="block text-xs text-muted-foreground">{text}</span></span>
                <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
