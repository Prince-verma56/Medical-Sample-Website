import { useId } from "react";
import { PRODUCT_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Map pin + medical cross whose upright is a two-tone capsule: "your pharmacy, findable". */
export function LogoMark({ className, mono }: { className?: string; mono?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("size-10 shrink-0", className)}>
      <defs>
        <linearGradient id={id} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0d9488" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <path fill={mono ? "#ffffff" : `url(#${id})`} d="M24 2C13.8 2 5.5 10 5.5 20.1 5.5 32.6 21 44 23 45.4a1.7 1.7 0 0 0 2 0C27 44 42.5 32.6 42.5 20.1 42.5 10 34.2 2 24 2Z" />
      <g fill={mono ? "#0f766e" : "#ffffff"}>
        <rect x="12" y="16.5" width="24" height="8" rx="4" />
        <rect x="20" y="8.5" width="8" height="24" rx="4" />
      </g>
      <path fill="#5eead4" d="M20 20.5h8v8a4 4 0 0 1-8 0Z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  const [first, second] = [PRODUCT_NAME.slice(0, 6), PRODUCT_NAME.slice(6)];
  return (
    <span className={cn("flex items-center gap-2 font-display text-[1.15rem] font-extrabold tracking-tight text-slate-900", className)}>
      <LogoMark />
      <span>{first}<span className="text-primary">{second}</span></span>
    </span>
  );
}
