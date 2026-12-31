"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Copy, Download, ExternalLink, Eye, Printer, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, Panel } from "@/components/dashboard/page-header";
import { Standee } from "@/components/dashboard/standee";
import { PharmacyQr } from "@/components/shared/pharmacy-qr";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useDemo, useOrigin } from "@/hooks/use-demo";
import { PUBLIC_PATH } from "@/lib/constants";

export function QrCodeView() {
  const { profile } = useDemo();
  const origin = useOrigin();
  const url = `${origin}${PUBLIC_PATH}`;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [preview, setPreview] = useState(false);
  const local = /\/\/(localhost|127\.0\.0\.1|\[::1\])/.test(origin);

  function download() {
    if (!canvas.current) return;
    const link = document.createElement("a");
    link.href = canvas.current.toDataURL("image/png");
    link.download = "pharmacy-qr.png";
    link.click();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    } catch {
      toast.error("Copying is blocked here. Select the link and copy it manually.");
    }
  }

  // Close the preview first so only the on-page standee is printed.
  const print = () => { setPreview(false); setTimeout(() => window.print(), 250); };

  return (
    <>
      <PageHeader title="QR Code" description="One code on your counter that opens your public pharmacy page.">
        <Button variant="outline" onClick={() => setPreview(true)}><Eye />Preview Standee</Button>
        <Button onClick={print}><Printer />Print Standee</Button>
      </PageHeader>

      <div data-print-reset className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div data-print-hide className="grid grid-cols-1 content-start gap-4">
          {local && (
            <p className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              <TriangleAlert className="mt-1 size-4 shrink-0" aria-hidden />
              <span>This code points to <strong>localhost</strong>, which a phone cannot open. To scan it, open this dashboard using your computer&rsquo;s network address (for example http://192.168.x.x:3000) on the same Wi-Fi, or deploy the demo.</span>
            </p>
          )}
          <Panel title={profile.name} description="Customers scan the code with their phone camera to see your address, hours, credentials and medicine availability.">
            <PharmacyQr className="mx-auto max-w-60 rounded-lg border p-2" />
            <p className="mt-4 text-xs font-medium text-muted-foreground">QR destination</p>
            <p className="mt-1 rounded-lg bg-muted px-3 py-2 font-mono text-xs break-all">{url}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" onClick={download}><Download />Download QR (PNG)</Button>
              <Button variant="outline" onClick={copy}><Copy />Copy link</Button>
              <Button asChild variant="ghost"><Link href={PUBLIC_PATH}><ExternalLink />Open page</Link></Button>
            </div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">Demo note: changes made in this dashboard are stored in this browser only. Another phone opening the link sees the original sample data.</p>
          </Panel>
          {origin && <QRCodeCanvas ref={canvas} value={url} size={1024} marginSize={3} level="M" className="hidden" />}
        </div>
        <div data-print-reset className="rounded-2xl border bg-muted p-4 sm:p-8"><Standee name={profile.name} city={profile.city} /></div>
      </div>

      <Dialog open={preview} onOpenChange={setPreview}>
        <DialogContent data-print-hide className="max-h-[94dvh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Standee preview</DialogTitle>
            <DialogDescription>Prints on one A4 page. Turn on background graphics if colours are missing.</DialogDescription>
          </DialogHeader>
          <Standee name={profile.name} city={profile.city} className="max-w-[min(100%,calc(62dvh*0.707))]" />
          <Button onClick={print}><Printer />Print Standee</Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
