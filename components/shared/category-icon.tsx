import { BandageAdhesive, Medicines, PainManagment, Stomach, WashHands } from "healthicons-react/outline";
import { cn } from "@/lib/utils";

const ICONS: Record<string, typeof Medicines> = {
  "General Medicines": Medicines,
  "Pain Relief": PainManagment,
  "Digestive Care": Stomach,
  "First Aid": BandageAdhesive,
  "Personal Care": WashHands,
};

export function CategoryIcon({ category, className }: { category: string; className?: string }) {
  const Icon = ICONS[category] ?? Medicines;
  return (
    <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl bg-teal-50 text-primary", className)} title={category}>
      <Icon className="size-7" aria-hidden />
    </span>
  );
}
