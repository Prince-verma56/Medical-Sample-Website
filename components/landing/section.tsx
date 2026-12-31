import { cn } from "@/lib/utils";

/** Shared landing styles so every section looks like part of one system. */
export const CARD = "rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-[box-shadow,translate,border-color] duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-900/10";
export const ICON_TILE = "grid size-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-primary ring-1 ring-teal-100 transition-colors duration-300 group-hover:bg-primary group-hover:text-white";
/** Each section is a rounded sheet that slides over the one before it, which ties the page together. */
export const SHEET = "relative -mt-8 overflow-clip rounded-t-[2rem] px-4 pt-20 pb-28 sm:-mt-12 sm:rounded-t-[3rem] sm:px-6 sm:pt-24 sm:pb-36";
export const SOFT = "bg-[#eef6f6]";

export function Section({ id, eyebrow, title, description, soft, side, children }: { id?: string; eyebrow: string; title: string; description?: string; soft?: boolean; side?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={cn(SHEET, soft ? SOFT : "bg-white")}>
      <div className={cn("mx-auto max-w-6xl", side && "lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-start lg:gap-12")}>
        <div className={cn("mx-auto mb-10 max-w-2xl text-center sm:mb-14", side && "lg:sticky lg:top-28 lg:mx-0 lg:text-left")}>
          <p><span className="mask-reveal inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-primary uppercase"><i className="h-px w-6 bg-primary/50" />{eyebrow}</span></p>
          <h2 className="mask-reveal mt-3 text-3xl font-extrabold tracking-tight text-balance text-slate-900 sm:text-[2.75rem] sm:leading-[1.12]">{title}</h2>
          {description && <p className="reveal mt-4 text-base leading-7 text-pretty text-slate-600">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
