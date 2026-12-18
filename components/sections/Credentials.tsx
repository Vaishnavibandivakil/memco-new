import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RERA } from "@/lib/data";
import { PRICE, PRICE_NOTE } from "@/lib/content";

/* Keep the pricing disclosure and approval stamp together in a compact layout. */
export function Credentials() {
  return (
    <section id="pricing" className="cr" data-tone="light" aria-labelledby="pricing-title">
      <div className="cr-layout">
        <div className="cr-kicker" data-fade>
          <p className="lbl">Homes at Jutaku</p>
          <p className="cr-subtitle">A private home. Shared possibilities.</p>
        </div>
        <h2 id="pricing-title" className="cr-body">
          <span className="cr-pretitle">RERA registered · Starting from</span>
          <span className="cr-price">{PRICE.replace("*", "")}<sup>*</sup></span>
        </h2>
        <div className="cr-disclosure" data-fade data-delay="0.6">
          <p className="cr-fine">{RERA}<br />{PRICE_NOTE}</p>
          <div className="cr-stamp" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/rera-approved-red-stamp.png" alt="" width={1254} height={1254} loading="lazy" />
          </div>
        </div>
        <div className="cr-visual" data-fade data-delay="0.75">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="cr-deco" src="/images/walking-trails.jpg" alt="Landscaped walking trails at Jutaku" loading="lazy" />
        </div>
        <div className="cr-actions" data-fade data-delay="0.85">
          <Link className="cr-action cr-action-primary" href="/book-visit">Book Jutaku experience</Link>
          <Link className="cr-action cr-action-secondary" href="/brochure">Enquire now <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
