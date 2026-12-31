import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { DISCLAIMER, PUBLIC_PATH, TAGLINE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t bg-card px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div><Logo /><p className="mt-2 text-sm text-muted-foreground">{TAGLINE}</p></div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li><Link href={PUBLIC_PATH} className="hover:text-foreground">Demo pharmacy</Link></li>
            <li><Link href="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
            <li><Link href="/#faq" className="hover:text-foreground">FAQ</Link></li>
            <li><Link href="/#contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <p className="mt-8 border-t pt-6 text-xs leading-5 text-muted-foreground">{DISCLAIMER} All sample pharmacy, licence, pharmacist and medicine details are fictional demonstration data.</p>
      </div>
    </footer>
  );
}
