import { cn } from "@/lib/utils";

export function Section({ id, eyebrow, title, description, className, children }: { id?: string; eyebrow: string; title: string; description?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("px-4 py-16 sm:px-6 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          {description && <p className="mt-4 leading-7 text-muted-foreground">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
