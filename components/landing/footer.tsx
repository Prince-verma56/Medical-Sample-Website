import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { DISCLAIMER, PUBLIC_PATH, TAGLINE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-[#eef6f6] px-4 pt-4 pb-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div><Logo /><p className="mt-2 text-sm text-muted-foreground">{TAGLINE}</p></div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li><Link href={PUBLIC_PATH} className="link-underline hover:text-primary">Demo pharmacy</Link></li>
            <li><Link href="/dashboard" className="link-underline hover:text-primary">Dashboard</Link></li>
            <li><Link href="/#faq" className="link-underline hover:text-primary">FAQ</Link></li>
            <li><Link href="/#contact" className="link-underline hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <p className="mt-8 border-t border-teal-200 pt-6 text-xs leading-5 text-muted-foreground">{DISCLAIMER} All sample pharmacy, licence, pharmacist and medicine details are fictional demonstration data.</p>
      </div>
    </footer>
  );
}
