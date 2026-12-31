"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { Communication, HealthcareIt, Home, Medicines, Pharmacy } from "healthicons-react/outline";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PUBLIC_PATH } from "@/lib/constants";
import { cn } from "@/lib/utils";

const LINKS = [
  ["Home", "/#home", "home", Home, "Back to the start"],
  ["Features", "/#features", "features", Medicines, "What your pharmacy gets"],
  ["How It Works", "/#how-it-works", "how-it-works", HealthcareIt, "Three simple steps"],
  ["Live Demo", PUBLIC_PATH, "demo", Pharmacy, "See a sample pharmacy page"],
  ["Contact", "/#contact", "contact", Communication, "Request a walkthrough"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("home");
  const [hover, setHover] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => () => setOpen(false), []);

  // Tracks which section is in view, and how far down the page the reader is.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.scale = `${max > 0 ? window.scrollY / max : 0} 1`;
      let current = "home";
      for (const [, , id] of LINKS) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The highlight pill slides to the hovered link, or back to the current one.
  useLayoutEffect(() => {
    const move = () => {
      const target = list.current?.querySelector<HTMLElement>(`[data-id="${hover ?? section}"]`);
      if (!target || !pill.current) return;
      pill.current.style.width = `${target.offsetWidth}px`;
      pill.current.style.translate = `${target.offsetLeft}px 0`;
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [hover, section]);

  return (
    <header className="sticky top-0 z-40 h-20 px-3 pt-3 sm:px-6">
      <nav aria-label="Main" className={cn("relative mx-auto flex h-16 items-center justify-between gap-3 overflow-hidden rounded-full border border-white bg-white/85 pr-2 pl-3 backdrop-blur-xl transition-all duration-500",
        scrolled ? "max-w-5xl shadow-xl shadow-teal-950/15" : "max-w-6xl shadow-lg shadow-teal-950/10")}>
        <Link href="/" aria-label="PharmaProfile home" className="transition-opacity hover:opacity-80"><Logo /></Link>
        <ul ref={list} onMouseLeave={() => setHover(null)} className="relative hidden items-center rounded-full bg-slate-100/80 p-1 text-sm font-medium text-slate-600 lg:flex">
          <span ref={pill} aria-hidden className="absolute inset-y-1 left-0 rounded-full bg-white shadow-md transition-all duration-300 ease-out" />
          {LINKS.map(([label, href, id]) => (
            <li key={id} data-id={id} onMouseEnter={() => setHover(id)} className="relative">
              <Link href={href} onFocus={() => setHover(id)} onBlur={() => setHover(null)} aria-current={id === section ? "location" : undefined} className="block rounded-full px-4 py-2 transition-colors hover:text-primary aria-[current]:text-primary">{label}</Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <Button asChild variant="ghost" className="hidden rounded-full md:inline-flex"><Link href="/dashboard">Dashboard</Link></Button>
          <Button asChild className="h-11 rounded-full px-4 sm:px-5"><Link href={PUBLIC_PATH}><span className="sm:hidden">Demo</span><span className="hidden sm:inline">Explore Demo</span> <ArrowRight /></Link></Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11 rounded-full lg:hidden" aria-label="Open menu"><Menu /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86%] gap-0 overflow-y-auto p-5">
              <SheetTitle><Logo /></SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <ul className="mt-6 grid gap-2">
                {LINKS.map(([label, href, id, Icon, hint]) => (
                  <li key={id}>
                    <SheetClose asChild>
                      <Link href={href} className={cn("flex items-center gap-3 rounded-2xl border p-3 transition-colors hover:bg-teal-50", id === section && "border-teal-300 bg-teal-50")}>
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-white"><Icon className="size-7" aria-hidden /></span>
                        <span className="flex-1"><span className="block font-semibold">{label}</span><span className="block text-xs text-muted-foreground">{hint}</span></span>
                        <ArrowRight className="size-4 text-primary" aria-hidden />
                      </Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" variant="outline" className="mt-4"><Link href="/dashboard">View Admin Dashboard</Link></Button>
            </SheetContent>
          </Sheet>
        </div>
        <span ref={bar} aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-teal-500 to-blue-500" style={{ scale: "0 1" }} />
      </nav>
    </header>
  );
}
