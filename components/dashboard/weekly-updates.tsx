"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, ExternalLink, History, Info, Send } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, Panel } from "@/components/dashboard/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useDemo } from "@/hooks/use-demo";
import { PUBLIC_PATH } from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/format";
import { countByStatus, getPendingChanges, toPublished } from "@/lib/inventory";
import { actions } from "@/lib/store";
import type { StockChange } from "@/types/pharmacy";

const TONE = { added: "bg-green-50 text-green-800", updated: "bg-blue-50 text-blue-800", removed: "bg-red-50 text-red-800" };

function ChangeList({ changes }: { changes: StockChange[] }) {
  return (
    <ul className="divide-y text-sm">
      {changes.map((change) => (
        <li key={change.id} className="flex items-start gap-3 py-3">
          <Badge variant="secondary" className={`w-18 capitalize ${TONE[change.kind]}`}>{change.kind}</Badge>
          <div className="min-w-0"><p className="font-medium">{change.name}</p>{change.details.map((d) => <p key={d} className="break-words text-muted-foreground">{d}</p>)}</div>
        </li>
      ))}
    </ul>
  );
}

export function WeeklyUpdates() {
  const { medicines, published, history, settings } = useDemo();
  const [open, setOpen] = useState(false);
  const [reviewed, setReviewed] = useState(false);

  const changes = getPendingChanges(medicines, published, settings.lowStockThreshold);
  const counts = countByStatus(medicines.map((m) => toPublished(m, settings.lowStockThreshold)));
  const since = Date.parse(published.publishedAt);
  const added = medicines.filter((m) => Date.parse(m.createdAt) > since).length;
  const updated = medicines.filter((m) => Date.parse(m.createdAt) <= since && Date.parse(m.updatedAt) > since).length;

  function publish() {
    actions.publish();
    setOpen(false);
    toast.success("Weekly update published", { description: "Your public page now shows this stock snapshot." });
  }

  return (
    <>
      <PageHeader title="Weekly Stock Updates" description="Review what changed, then publish a dated snapshot to your public page.">
        <Button asChild variant="outline"><Link href={PUBLIC_PATH}><ExternalLink />Public page</Link></Button>
        <Button onClick={() => { setReviewed(false); setOpen(true); }}><Send />Publish weekly update</Button>
      </PageHeader>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[["Last published", formatDate(published.publishedAt)], ["Added since then", added], ["Updated since then", updated], ["Unpublished changes", changes.length]].map(([label, value]) => (
          <div key={label} className="rounded-2xl border bg-card p-4"><dt className="text-xs text-muted-foreground">{label}</dt><dd className="mt-1 text-xl font-semibold tabular-nums">{value}</dd></div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted-foreground">Current inventory: {counts.in} in stock, {counts.low} low, {counts.out} unavailable.</p>
      <p className="mt-3 flex gap-2 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs leading-5 text-blue-900">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />Publishing updates only your PharmaProfile demo page in this browser. Nothing is sent to FSDA or any government authority.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[3fr_2fr]">
        <Panel title="Changes waiting to be published" className="self-start">
          {changes.length ? <ChangeList changes={changes} /> : <EmptyState icon={CircleCheck} title="Nothing waiting" description="Your public page matches the current inventory. You can still publish to confirm stock for this week." />}
        </Panel>
        <Panel title="Update history" className="self-start">
          {history.length ? (
            <ol className="grid grid-cols-1 gap-2">
              {history.map((record) => (
                <li key={record.id}>
                  <details className="rounded-xl border px-4 py-3">
                    <summary className="cursor-pointer text-sm font-medium">
                      {formatDateTime(record.publishedAt)}
                      <span className="block pl-4 font-normal text-muted-foreground">{record.total} medicines · {record.changes.length} change{record.changes.length === 1 ? "" : "s"}</span>
                    </summary>
                    {record.changes.length ? <ChangeList changes={record.changes} /> : <p className="pt-2 text-sm text-muted-foreground">Stock re-confirmed without changes.</p>}
                  </details>
                </li>
              ))}
            </ol>
          ) : <EmptyState icon={History} title="No updates yet" description="Published updates will be listed here." />}
        </Panel>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex max-h-[90dvh] flex-col">
          <DialogHeader>
            <DialogTitle>Confirm weekly update</DialogTitle>
            <DialogDescription>{changes.length ? `${changes.length} change${changes.length > 1 ? "s" : ""} will go live on your public page.` : "No changes. Publishing will refresh the Last Updated date."}</DialogDescription>
          </DialogHeader>
          {changes.length > 0 && <div className="min-h-0 overflow-y-auto rounded-xl border px-3"><ChangeList changes={changes} /></div>}
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <input type="checkbox" className="mt-0.5 size-4 accent-primary" checked={reviewed} onChange={(e) => setReviewed(e.target.checked)} />
            I have reviewed the stock information and it is accurate to the best of my knowledge.
          </label>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button disabled={!reviewed} onClick={publish}>Publish snapshot</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
