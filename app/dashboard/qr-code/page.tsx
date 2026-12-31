import type { Metadata } from "next";
import { QrCodeView } from "@/components/dashboard/qr-code";

export const metadata: Metadata = { title: "QR Code" };

export default function Page() {
  return <QrCodeView />;
}
