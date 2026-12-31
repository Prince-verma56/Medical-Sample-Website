"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import shelves from "@/public/images/shelves.jpg";

/** "Portal zoom": a circular window into the pharmacy that opens on scroll and leads into the steps. */
export function PortalZoom() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom bottom", scrub: 0.5 } })
        .fromTo("[data-portal]", { clipPath: "circle(22% at 50% 55%)" }, { clipPath: "circle(100% at 50% 50%)", ease: "power1.in" }, 0)
        .fromTo("[data-portal-image]", { scale: 1.2 }, { scale: 1 }, 0)
        .fromTo("[data-portal-ring]", { scale: 1, opacity: 1 }, { scale: 3.5, opacity: 0 }, 0);
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="portal-title" className="relative -mt-8 rounded-t-[2rem] bg-[#eef6f6] motion-safe:h-[170vh] sm:-mt-12 sm:rounded-t-[3rem]">
      <div className="relative h-[70vh] overflow-clip rounded-t-[inherit] motion-safe:sticky motion-safe:top-0 motion-safe:h-dvh motion-safe:max-h-[62rem]">
        <div data-portal-ring aria-hidden className="absolute top-[55%] left-1/2 hidden size-[50vmin] -translate-1/2 rounded-full border-2 border-teal-500/50 shadow-[0_0_70px_rgba(13,148,136,0.3)] motion-safe:block" />
        <div data-portal className="absolute inset-0">
          <Image data-portal-image src={shelves} alt="A pharmacy counter shelf stocked with medicine boxes" fill sizes="(max-width: 1023px) 220vw, 100vw" placeholder="blur" className="object-cover object-[35%_center]" />
          <span className="absolute bottom-16 left-4 rounded-full bg-white/80 px-3 py-1 text-xs">Sample imagery</span>
        </div>
        <div className="absolute inset-x-3 top-24 mx-auto w-fit max-w-full rounded-3xl border border-white bg-white/75 px-6 py-4 text-center shadow-xl backdrop-blur-xl">
          <h2 id="portal-title" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">From your counter to their phone.</h2>
          <p className="mt-1 text-sm text-slate-700 sm:text-base">One scan takes a customer inside your digital pharmacy.</p>
        </div>
      </div>
    </section>
  );
}
