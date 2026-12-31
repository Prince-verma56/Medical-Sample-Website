import { BadgeCheck, Clock, MapPin, Search } from "lucide-react";
import { previewState } from "@/data/mock/seed";
import { LogoMark } from "@/components/shared/logo";
import { PharmacyQr } from "@/components/shared/pharmacy-qr";
import { StatusBadge } from "@/components/shared/status-badge";

const { profile, published } = previewState;
const sample = [published.medicines[0], published.medicines[2], published.medicines[3], published.medicines[4]];

/** Interface mockups built from the same sample data as the live demo. Decorative. */
export function ProductPreview() {
  return (
    <div aria-hidden className="mx-auto grid max-w-6xl animate-rise grid-cols-2 items-end gap-4 text-slate-900 select-none [animation-delay:400ms] lg:grid-cols-[220px_minmax(0,1fr)_220px] lg:gap-6">
      {/* Public website */}
      <div className="col-span-2 overflow-hidden rounded-2xl border bg-card text-left shadow-2xl shadow-slate-900/10 lg:order-2 lg:col-span-1">
        <div className="flex items-center gap-1.5 border-b bg-muted/70 px-4 py-2.5">
          {[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-slate-300" />)}
          <span className="ml-3 truncate rounded-md bg-card px-3 py-0.5 text-[11px] text-muted-foreground">/pharmacy/citycare-medicals</span>
        </div>
        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <LogoMark />
            <div className="min-w-0">
              <p className="font-semibold">{profile.name}</p>
              <p className="flex items-center gap-1 truncate text-xs text-muted-foreground"><MapPin className="size-3" />{profile.city}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border p-3"><p className="text-muted-foreground">Drug licence (sample)</p><p className="mt-1 truncate font-medium">{profile.licenceNumber}</p></div>
            <div className="rounded-lg border p-3"><p className="text-muted-foreground">Pharmacist (sample)</p><p className="mt-1 truncate font-medium">{profile.pharmacist.name.replace(" (Sample)", "")}</p></div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs text-muted-foreground"><Search className="size-3.5" />Search medicine availability</div>
          <ul className="mt-2 divide-y text-xs">
            {sample.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-2 py-2.5">
                <span className="truncate font-medium">{m.name} <span className="font-normal text-muted-foreground">{m.strength}</span></span>
                <StatusBadge status={m.status} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* QR standee */}
      <div className="self-center rounded-2xl border bg-card p-4 text-center shadow-xl shadow-slate-900/10 lg:order-1 lg:self-end">
          <p className="text-sm font-semibold">{profile.name}</p>
          <PharmacyQr className="mx-auto my-3" />
          <p className="text-[11px] font-medium text-primary">Scan to View Pharmacy Information</p>
        </div>
      {/* Phone */}
      <div className="rounded-[1.75rem] border-[6px] border-slate-800 bg-card p-3 text-left shadow-xl shadow-slate-900/10 lg:order-3">
          <span className="mx-auto mb-3 block h-1.5 w-14 rounded-full bg-slate-900" />
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="flex items-center gap-1 text-[10px] text-muted-foreground"><Clock className="size-3" />8 AM – 10 PM</p>
          <p className="mt-2 flex items-center gap-1 rounded-md bg-teal-50 px-2 py-1 text-[10px] font-medium text-primary"><BadgeCheck className="size-3" />Sample licence details</p>
          <ul className="mt-2 grid grid-cols-1 gap-1.5">
            {sample.slice(0, 3).map((m) => (
              <li key={m.id} className="rounded-lg border p-2">
                <p className="truncate text-[11px] font-medium">{m.name}</p>
                <StatusBadge status={m.status} className="mt-1 px-1.5 py-0.5 text-[9px]" />
              </li>
            ))}
          </ul>
      </div>
    </div>
  );
}
