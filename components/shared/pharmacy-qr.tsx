"use client";

import { QRCodeSVG } from "qrcode.react";
import { useOrigin } from "@/hooks/use-demo";
import { PUBLIC_PATH } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** QR for the public profile on whatever origin the app is currently served from. */
export function PharmacyQr({ className }: { className?: string }) {
  const origin = useOrigin();
  if (!origin) return <div className={cn("aspect-square animate-pulse rounded-lg bg-muted", className)} />;
  return (
    <QRCodeSVG
      value={`${origin}${PUBLIC_PATH}`}
      size={512}
      level="M"
      marginSize={1}
      fgColor="#0f172a"
      title="QR code linking to the pharmacy information page"
      className={cn("h-auto w-full", className)}
    />
  );
}
