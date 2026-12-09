import { Chars } from "@/components/Chars";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RERA } from "@/lib/data";
import { PRICE, PRICE_NOTE } from "@/lib/content";

/* Keep the pricing disclosure and approval stamp together in a compact layout. */
export function Credentials() {
  return (
    <section id="pricing" className="cr" data-tone="light" aria-labelledby="pricing-title">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cr-deco" src="/images/walking-trails.jpg" alt="" loading="lazy" data-rise />
      <div className="cr-layout">
        <div className="cr-kicker" data-fade>
          <p className="lbl">Homes at Jutaku</p>
          <p className="cr-subtitle">A private home. Shared possibilities.</p>
        </div>
        <h2 id="pricing-title" className="cr-body disp">
          <span className="cr-line" data-chars><Chars text="RERA REGISTERED" /><sup>*</sup></span>
          <span className="cr-line" data-chars data-delay="0.3"><Chars text="STARTING FROM" /></span>
          <span className="cr-line" data-chars data-delay="0.45"><Chars text={PRICE.toUpperCase()} /></span>
        </h2>
        <p className="cr-fine" data-fade data-delay="0.6">*{RERA}<br />{PRICE_NOTE}</p>
        <div className="cr-stamp" aria-hidden="true" data-fade data-delay="0.75">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/rera-approved-red-stamp.png" alt="" width={1254} height={1254} loading="lazy" />
        </div>
        <div className="cr-actions" data-fade data-delay="0.85">
          <Link className="cr-action cr-action-primary" href="/book-visit">Book Jutaku experience</Link>
          <Link className="cr-action cr-action-secondary" href="/brochure">Enquire now <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
