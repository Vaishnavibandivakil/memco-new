"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const SLIDES = [
  {
    label: "01 / The project",
    title: "Own 500 sq. ft. Experience 50,000+ sq. ft.",
    body: "100X Lifestyle. First-of-its-kind in India.",
    action: "Explore JUTAKU",
    href: "#project",
    image: "/images/homepage-master.webp",
    alt: "Jutaku tower and shared spaces at dusk",
  },
  {
    label: "02 / From the blog",
    title: "The Space Challenge: Finding Better Ways to Live in Growing Cities",
    body: "Rethinking how we use space and what makes a home feel complete.",
    action: "Read the story",
    href: "/blog/right-sized-living",
    image: "/images/intro/living.webp",
    alt: "Warm, open Jutaku living room",
  },
  {
    label: "03 / Current offer",
    title: "Your Home at JUTAKU",
    body: "Starting from ₹68.5 lakhs.*",
    note: "*Premium pricing applicable based on floor rise, corner unit and east facing.",
    action: "Enquire now",
    href: "/brochure",
    image: "/images/jutaku-exterior-hero.webp",
    alt: "Illustrative exterior view of Jutaku",
  },
] as const;

const SLIDE_MS = 6500;

export function HomeHighlights() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setActive((current) => (current + 1) % SLIDES.length);
      }
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [visible, paused]);

  const slide = SLIDES[active];
  return (
    <section className="hh" ref={root} data-tone="light" aria-label="Jutaku highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
      <div className="hh-inner">
        <div className="hh-copy" key={active}>
          <p className="lbl hh-label">{slide.label}</p>
          <h2>{slide.title}</h2>
          <p className="hh-description">{slide.body}</p>
          {"note" in slide && <p className="hh-note">{slide.note}</p>}
          <Link className="hh-link" href={slide.href}>{slide.action} <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="hh-visual">
          {SLIDES.map((item, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={item.label} src={item.image} alt={active === index ? item.alt : ""} className={active === index ? "is-active" : ""} loading="lazy" aria-hidden={active !== index} />
          ))}
        </div>
        <div className="hh-controls" role="group" aria-label="Select highlight">
          {SLIDES.map((item, index) => (
            <button key={item.label} type="button" aria-label={item.label} aria-pressed={active === index} className={active === index ? "is-active" : ""} onClick={() => setActive(index)}>
              <span>{String(index + 1).padStart(2, "0")}</span><i />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
