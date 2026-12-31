export function PageHeader({ title, description, children }: { title: string; description: string; children?: React.ReactNode }) {
  return (
    <div data-print-hide className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function Panel({ title, description, action, className = "", children }: { title?: string; description?: string; action?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <section className={`animate-in rounded-2xl border bg-card p-4 duration-500 fade-in slide-in-from-bottom-1 sm:p-6 ${className}`}>
      {title && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div><h2 className="font-semibold">{title}</h2>{description && <p className="text-sm text-muted-foreground">{description}</p>}</div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
