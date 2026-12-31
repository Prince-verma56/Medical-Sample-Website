import { Building2, FileBadge, Globe, LayoutDashboard, PackageSearch, QrCode, ScanLine, UserRound, Wrench, type LucideIcon } from "lucide-react";
import { Section } from "@/components/landing/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { previewState } from "@/data/mock/seed";
import { cn } from "@/lib/utils";

const PROBLEMS: [LucideIcon, string, string, string][] = [
  [Globe, "No dedicated public website", "Customers searching for your store find scattered listings, or nothing at all.", "md:col-span-3"],
  [FileBadge, "Licence details are hard to reach", "Drug licence and pharmacist information usually stays on a wall inside the shop.", "md:col-span-3"],
  [PackageSearch, "Stock information is not organised", "Availability lives in registers, memory or billing software nobody outside can see.", "md:col-span-2"],
  [ScanLine, "No QR access to information", "Customers at the counter have no quick way to open your pharmacy's details.", "md:col-span-2"],
  [Wrench, "No simple management tool", "Keeping anything online feels like a job for a developer, so it never happens.", "md:col-span-2"],
];

export function Problem() {
  return (
    <Section eyebrow="The challenge" title="Traditional Pharmacies Need a Better Digital Presence." description="Good neighbourhood pharmacies are trusted in person, but hard to find and verify online.">
      <ul className="grid gap-4 md:grid-cols-6">
        {PROBLEMS.map(([Icon, title, text, span], i) => (
          <li key={title} data-reveal className={cn("rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-slate-900/5", span)}>
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-muted"><Icon className="size-5" aria-hidden /></span>
              <span className="font-mono text-sm text-slate-300">0{i + 1}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const { profile, published } = previewState;

function Feature({ icon: Icon, title, text, className, children }: { icon: LucideIcon; title: string; text: string; className?: string; children?: React.ReactNode }) {
  return (
    <li data-reveal className={cn("group flex flex-col rounded-2xl border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-teal-900/5", className)}>
      <span className="grid size-11 place-items-center rounded-xl bg-teal-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white"><Icon className="size-5" aria-hidden /></span>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
      {children && <div aria-hidden className="mt-auto pt-5">{children}</div>}
    </li>
  );
}

const rowStyle = "flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2 text-xs";

export function Solution() {
  return (
    <Section id="features" className="bg-card" eyebrow="Our solution" title="Everything Your Pharmacy Needs in One Place." description="A complete digital profile that the owner controls, without learning web development.">
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Feature icon={Globe} className="sm:col-span-2" title="Public Pharmacy Website" text="A clean, mobile-first page with your address, hours, credentials and medicine availability.">
          <div className="rounded-lg border bg-background p-3 text-xs"><p className="font-semibold">{profile.name}</p><p className="text-muted-foreground">{profile.address}, {profile.city}</p></div>
        </Feature>
        <Feature icon={FileBadge} title="Drug Licence Information" text="Licence number, holder name and validity, presented clearly." />
        <Feature icon={UserRound} title="Registered Pharmacist Profile" text="Name, qualification, registration number and photograph." />
        <Feature icon={PackageSearch} className="sm:col-span-2" title="Weekly Medicine Stock Updates" text="Review changes and publish a dated availability snapshot in a few taps.">
          <div className="grid grid-cols-1 gap-1.5">
            {published.medicines.slice(1, 4).map((m) => <div key={m.id} className={rowStyle}><span className="truncate">{m.name}</span><StatusBadge status={m.status} /></div>)}
          </div>
        </Feature>
        <Feature icon={LayoutDashboard} title="Pharmacy Admin Dashboard" text="Manage inventory, profile and publishing from a phone or computer." />
        <Feature icon={QrCode} title="QR Code Standee" text="A printable counter standee that opens your public page." />
        <Feature icon={Building2} className="sm:col-span-2 lg:col-span-4" title="Hospital Pricing Disclosure Module" text="An optional module for applicable hospital / in-patient pharmacies to list manufacturer, brand, generic name, PTR and PTC. It is not switched on for ordinary retail stores." />
      </ul>
    </Section>
  );
}
