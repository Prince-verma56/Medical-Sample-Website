"use client";

import Image from "next/image";
import pillStrips from "@/public/images/pill-strips.jpg";
import Link from "next/link";
import { ArrowLeft, Clock, FlaskConical, MapPin, Navigation, PackageSearch, Phone } from "lucide-react";
import { Doctor, ICertificatePaper } from "healthicons-react/outline";
import { MedicineAvailability } from "@/components/pharmacy/medicine-availability";
import { ProfileSkeleton } from "@/components/pharmacy/profile-skeleton";
import { LogoMark } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { useDemo, useHydrated } from "@/hooks/use-demo";
import { DISCLAIMER } from "@/lib/constants";
import { formatDate, formatMoney, initials } from "@/lib/format";
import type { Pharmacist } from "@/types/pharmacy";

function Photo({ pharmacist }: { pharmacist: Pharmacist }) {
  return pharmacist.photo ? (
    // eslint-disable-next-line @next/next/no-img-element -- locally stored data URL
    <img src={pharmacist.photo} alt={`Photograph of ${pharmacist.name}`} className="size-28 rounded-2xl border object-cover" />
  ) : (
    <div role="img" aria-label="Photograph placeholder" className="grid size-28 place-items-center rounded-2xl border border-dashed bg-muted text-center text-muted-foreground">
      <span><Doctor className="mx-auto size-12" aria-hidden /><span className="mt-1 block text-[10px]">Photo placeholder</span></span>
    </div>
  );
}

function Rows({ items }: { items: [string, string][] }) {
  return (
    <dl className="divide-y text-sm">
      {items.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="font-medium break-words sm:text-right">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const SampleTag = () => <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 ring-1 ring-amber-600/25 ring-inset">Sample data · not verified</span>;

export function PublicProfile() {
  const { profile, profileUpdatedAt, published, settings, pricing } = useDemo();
  const hydrated = useHydrated();
  if (!hydrated) return <ProfileSkeleton />;

  const { pharmacist } = profile;
  const telephone = `tel:${profile.phone.replace(/[^\d+]/g, "")}`;
  const showPricing = profile.type === "hospital" && settings.showPricing && pricing.length > 0;

  return (
    <div className="pb-20 sm:pb-0">
      <div className="flex items-center justify-between gap-3 bg-slate-900 px-4 py-2 text-xs text-slate-200">
        <p className="flex items-center gap-1.5"><FlaskConical className="size-3.5 shrink-0" aria-hidden />Demonstration profile with fictional details</p>
        <Link href="/" className="flex shrink-0 items-center gap-1 underline-offset-4 hover:underline"><ArrowLeft className="size-3" aria-hidden />PharmaProfile</Link>
      </div>

      <header className="border-b bg-card">
        <div aria-hidden className="relative h-36 overflow-hidden sm:h-56">
          <Image src={pillStrips} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" placeholder="blur" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 via-teal-800/45 to-blue-900/30" />
        </div>
        <div className="mx-auto max-w-5xl px-4 pb-7 sm:px-6 sm:pb-10">
          <div className="relative -mt-8 flex items-end gap-4 sm:-mt-10">
            <span className="rounded-2xl bg-card p-2 shadow-md ring-4 ring-card"><LogoMark className="size-16 sm:size-20" /></span>
            <div className="min-w-0 translate-y-1">
              <p className="mb-1 inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-medium text-primary ring-1 ring-primary/20">Demo pharmacy</p>
              <h1 className="text-2xl font-semibold tracking-tight break-words sm:text-4xl">{profile.name}</h1>
              </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{profile.type === "hospital" ? "Hospital / In-patient Pharmacy" : "Retail Pharmacy"} · Digital pharmacy information profile</p>
          <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            {([[MapPin, "Address", `${profile.address}, ${profile.city}`], [Phone, "Contact", profile.phone], [Clock, "Opening hours", profile.openingHours]] as const).map(([Icon, label, value]) => (
              <li key={label} className="lift flex gap-3 rounded-xl border bg-background p-3.5">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span className="min-w-0"><span className="block text-xs text-muted-foreground">{label}</span><span className="font-medium break-words">{value}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-8 sm:px-6 sm:py-12">
        <section aria-labelledby="credentials-title">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="credentials-title" className="text-2xl font-semibold tracking-tight">Pharmacy Credentials</h2>
            <SampleTag />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border bg-card p-5">
              <h3 className="mb-2 flex items-center gap-2 font-semibold"><ICertificatePaper className="size-7 text-primary" aria-hidden />Drug licence</h3>
              <Rows items={[["Licence number", profile.licenceNumber], ["Licence holder", profile.licenceHolder], ["Valid until", formatDate(profile.licenceValidUntil)]]} />
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold"><Doctor className="size-7 text-primary" aria-hidden />Registered pharmacist</h3>
              <div className="flex flex-col items-center gap-3 text-center">
                <Photo pharmacist={pharmacist} />
                <div><p className="text-lg font-semibold">{pharmacist.name || initials(profile.name)}</p><p className="text-sm text-primary">{pharmacist.designation}</p></div>
              </div>
              <div className="mt-3"><Rows items={[["Qualification", pharmacist.qualification], ["Registration number", pharmacist.registrationNumber]]} /></div>
            </div>
          </div>
        </section>

        <MedicineAvailability snapshot={published} settings={settings} />

        {showPricing && (
          <section aria-labelledby="pricing-title">
            <h2 id="pricing-title" className="text-2xl font-semibold tracking-tight">Pricing Disclosure</h2>
            <p className="mt-1 text-sm text-muted-foreground">Sample hospital pharmacy pricing information.</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {pricing.map((row) => (
                <li key={row.id} className="rounded-xl border bg-card p-4">
                  <p className="font-semibold">{row.brand}</p>
                  <p className="mb-2 text-sm text-muted-foreground">{row.generic} · {row.manufacturer}</p>
                  <Rows items={[["PTR (Price to Retailer)", formatMoney(row.ptr)], ["PTC (Price to Consumer)", formatMoney(row.ptc)]]} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="contact-title" className="rounded-2xl border bg-card p-5 sm:p-8">
          <h2 id="contact-title" className="text-2xl font-semibold tracking-tight">Contact &amp; Visit</h2>
          <div className="mt-3"><Rows items={[["Store address", `${profile.address}, ${profile.city}`], ["Phone", profile.phone], ["Opening hours", profile.openingHours]]} /></div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button asChild size="lg"><a href={telephone}><Phone />Call the store</a></Button>
            {profile.directionsUrl ? (
              <Button asChild size="lg" variant="outline"><a href={profile.directionsUrl} target="_blank" rel="noopener noreferrer"><Navigation />Get directions</a></Button>
            ) : (
              <Button size="lg" variant="outline" disabled><Navigation />Directions link not added (demo)</Button>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t bg-card px-4 py-8 text-xs leading-5 text-muted-foreground sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">{profile.name}</p>
            <p>Stock last published {formatDate(published.publishedAt)} · Profile last updated {formatDate(profileUpdatedAt)}</p>
          </div>
          <p><strong className="text-foreground">Independent digital profile.</strong> {DISCLAIMER}</p>
          <p><strong className="text-foreground">Privacy and information use.</strong> This page shows business information for general reference and does not ask visitors for personal or health information. It is not a prescription, diagnosis, recommendation or offer to sell medicines.</p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t bg-card/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
        <Button asChild size="lg" variant="outline"><a href="#availability"><PackageSearch />Medicines</a></Button>
        <Button asChild size="lg"><a href={telephone}><Phone />Call</a></Button>
      </nav>
    </div>
  );
}
