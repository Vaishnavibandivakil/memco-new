"use client";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Split } from "@/components/Split";
import { AreaBreakdownChart } from "@/components/AreaBreakdownChart";
import { gsap, useScene } from "@/lib/motion";
const MAIN_PROJECT_VIDEO_ID = "zikrpJU3dt0";

/* Lead with the project film, then show the ownership statement and interactive area breakdown. */
export function Quote() {
  const root = useRef<HTMLElement>(null);
  useScene(root, ({ reduced }) => {
    if (reduced) return;
    const q = gsap.utils.selector(root);
    gsap.fromTo(q(".st-wide"), { clipPath: "inset(25% 34% 25% 34%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: q(".st-wide")[0], start: "top 95%", end: "top 12%", scrub: 1 } });
  });
  return (
    <section ref={root} className="st" data-tone="light">
      <div className="st-wide">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://i.ytimg.com/vi/${MAIN_PROJECT_VIDEO_ID}/maxresdefault.jpg`} alt="" loading="lazy" />
        <iframe
          className="st-wide-film"
          src={`https://www.youtube-nocookie.com/embed/${MAIN_PROJECT_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${MAIN_PROJECT_VIDEO_ID}&controls=0&disablekb=1&fs=0&playsinline=1&rel=0`}
          title="Trees First, Towers Next — background film"
          allow="autoplay; encrypted-media; picture-in-picture"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>
      <div className="st-intro">
        <p>JUTAKU brings together private home ownership and a wider shared lifestyle. With thoughtfully planned spaces for recreation, work, creativity, relaxation and social connection, it reimagines the possibilities of urban living.</p>
        <Link href="#project">Discover JUTAKU <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <Split className="st-split" left="OWN 500 SQ.FT." right="EXPERIENCE 50,000 SQ.FT." />
      <div className="st-grid">
        <AreaBreakdownChart />
      </div>
    </section>
  );
}
