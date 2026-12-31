import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, LayoutDashboard, Sparkles } from "lucide-react";
import { ProductPreview } from "@/components/landing/product-preview";
import { Button } from "@/components/ui/button";
import { PUBLIC_PATH } from "@/lib/constants";
import shelves from "@/public/images/shelves.jpg";

const HIGHLIGHTS = ["Your own pharmacy web page", "Weekly stock publishing", "Printable counter QR", "Maintenance handled for you"];

export function Hero() {
  return (
    <section id="home" className="relative -mt-20 bg-white">
      {/* Phones: photo on top, a glass sheet slides over its edge. Desktop: full photo with the panel beside the person. */}
      <div className="relative isolate overflow-clip lg:flex lg:min-h-[min(100svh,54rem)] lg:flex-col lg:justify-center lg:px-6 lg:pt-24 lg:pb-6">
        <div className="relative h-[min(54svh,30rem)] min-h-80 overflow-clip lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <div className="parallax absolute inset-0">
            <Image src={shelves} alt="A person taking a medicine box from a pharmacy shelf" fill sizes="(max-width: 1023px) 200vw, 100vw" loading="eager" fetchPriority="high" placeholder="blur" className="object-cover object-[28%_center] lg:object-center" />
          </div>
        </div>

        <div className="relative mx-auto -mt-16 w-full max-w-6xl lg:mt-0">
          <div className="w-full animate-rise rounded-t-3xl border-t border-white bg-white/70 px-5 pt-6 pb-2 text-center shadow-[0_-12px_40px_-12px_rgba(15,23,42,0.25)] backdrop-blur-xl backdrop-saturate-150 sm:px-8 lg:mr-0 lg:ml-auto lg:max-w-[34rem] lg:rounded-3xl lg:border lg:border-white/70 lg:bg-white/65 lg:p-8 lg:text-left lg:shadow-2xl lg:shadow-slate-900/20">
            <p className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3 py-1 text-xs font-semibold text-teal-800">
              <Sparkles className="size-3.5" aria-hidden />Digital Solutions for Modern Pharmacies
            </p>
            <h1 className="mt-4 text-[2rem] leading-[1.1] font-extrabold tracking-tight text-balance text-slate-950 sm:text-5xl sm:leading-[1.08]">
              Your Pharmacy Deserves a <span className="bg-gradient-to-r from-teal-800 to-blue-800 bg-clip-text text-transparent">Digital Identity.</span>
            </h1>
            <p className="mt-4 text-sm leading-6 font-medium text-pretty text-slate-800 sm:text-base sm:leading-7">
              One professional platform for your pharmacy website, licence information, pharmacist profile, medicine stock updates and customer-facing QR access.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
              <Button asChild size="lg" className="h-12 rounded-xl px-5 text-base shadow-lg shadow-teal-900/25"><Link href={PUBLIC_PATH}>Explore Live Demo <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-xl border-white bg-white/70 px-5 text-base hover:bg-white"><Link href="/dashboard"><LayoutDashboard />View Admin Dashboard</Link></Button>
            </div>
            <ul className="mx-auto mt-5 grid max-w-xl grid-cols-2 gap-x-3 gap-y-2 border-t border-slate-900/10 pt-4 text-left text-xs font-semibold text-slate-800 sm:text-[13px]">
              {HIGHLIGHTS.map((item) => <li key={item} className="flex items-start gap-1.5"><Check className="mt-0.5 size-4 shrink-0 text-teal-800" aria-hidden />{item}</li>)}
            </ul>
          </div>
        </div>
        <span className="absolute top-24 left-3 rounded-full bg-white/70 px-3 py-1 text-xs text-slate-800 backdrop-blur lg:top-auto lg:bottom-4 lg:left-4">Sample imagery</span>
      </div>
      <div className="px-4 pt-14 pb-10 sm:px-6 sm:pt-20">
        <ProductPreview />
      </div>
    </section>
  );
}
