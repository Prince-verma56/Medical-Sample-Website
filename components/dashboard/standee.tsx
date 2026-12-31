import { ScanLine } from "lucide-react";
import { LogoMark } from "@/components/shared/logo";
import { PharmacyQr } from "@/components/shared/pharmacy-qr";
import { cn } from "@/lib/utils";

/** A4 counter standee. Sized in container units so screen preview and print match. */
export function Standee({ name, city, className }: { name: string; city: string; className?: string }) {
  return (
    <div className={cn("standee @container mx-auto aspect-[210/297] w-full max-w-sm overflow-hidden rounded-2xl border bg-white text-center shadow-xl shadow-slate-900/10", className)}>
      <div className="flex h-full flex-col">
        <div className="bg-gradient-to-br from-primary to-teal-900 px-[6cqw] py-[5cqw] text-white">
          <LogoMark mono className="mx-auto size-[11cqw]" />
          <p className="mt-[3cqw] text-[8.5cqw] leading-tight font-semibold break-words">{name}</p>
          <p className="text-[3.6cqw] text-teal-100">{city}</p>
        </div>
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-[6cqw]">
          <div className="rounded-[5cqw] border-[0.8cqw] border-slate-900 p-[3cqw]"><PharmacyQr className="w-[42cqw]!" /></div>
          <p className="mt-[4cqw] text-[5.6cqw] leading-tight font-semibold text-balance">Scan to View Pharmacy Information</p>
          <p className="mt-[2cqw] flex items-center gap-[1.5cqw] text-[3cqw] text-slate-500"><ScanLine className="size-[4cqw]" aria-hidden />Point your phone camera at the code</p>
        </div>
        <div className="border-t px-[6cqw] py-[4cqw]">
          <p className="text-[3.6cqw] font-semibold text-primary">Pharmacy Digital Information Portal</p>
          <p className="text-[2.6cqw] text-slate-500">Powered by PharmaProfile · Independent technology service</p>
        </div>
      </div>
    </div>
  );
}
