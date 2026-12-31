import { STATUS_LABEL } from "@/lib/inventory";
import { cn } from "@/lib/utils";
import type { StockStatus } from "@/types/pharmacy";

const STYLE: Record<StockStatus, string> = {
  in: "bg-green-50 text-green-800 ring-green-600/20 [&>i]:bg-success",
  low: "bg-amber-50 text-amber-800 ring-amber-600/25 [&>i]:bg-warning",
  out: "bg-red-50 text-red-800 ring-red-600/20 [&>i]:bg-destructive",
};

export function StatusBadge({ status, className }: { status: StockStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ring-1 ring-inset", STYLE[status], className)}>
      <i className="size-1.5 rounded-full" aria-hidden />
      {STATUS_LABEL[status]}
    </span>
  );
}
