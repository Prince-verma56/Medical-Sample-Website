import { Cross } from "lucide-react";
import { PRODUCT_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-brand-blue text-white shadow-sm", className)}>
      <Cross className="size-1/2" strokeWidth={2.5} aria-hidden />
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5 text-[1.05rem] font-semibold tracking-tight", className)}>
      <LogoMark />
      {PRODUCT_NAME}
    </span>
  );
}
