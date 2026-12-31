"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PUBLIC_PATH } from "@/lib/constants";

const LINKS = [
  ["Home", "/#home"],
  ["Features", "/#features"],
  ["How It Works", "/#how-it-works"],
  ["Live Demo", PUBLIC_PATH],
  ["Contact", "/#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => () => setOpen(false), []);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="PharmaProfile home"><Logo /></Link>
        <ul className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {LINKS.map(([label, href]) => (
            <li key={label}><Link href={href} className="transition-colors hover:text-foreground">{label}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex"><Link href={PUBLIC_PATH}>Explore Demo <ArrowRight /></Link></Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu"><Menu /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[82%] gap-0 p-5">
              <SheetTitle><Logo /></SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <ul className="mt-8 grid">
                {LINKS.map(([label, href]) => (
                  <li key={label} className="border-b">
                    <SheetClose asChild><Link href={href} className="block py-4 text-lg font-medium">{label}</Link></SheetClose>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-2">
                <Button asChild size="lg"><Link href={PUBLIC_PATH}>Explore Demo</Link></Button>
                <Button asChild size="lg" variant="outline"><Link href="/dashboard">View Admin Dashboard</Link></Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
