import "@/app/globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteNavbar, SiteFooter } from "@/components/site";
import { ContentProtection } from "@/components/client";

export const metadata: Metadata = {
  title: "Page not found — Tamilselvan Madhu",
  robots: { index: false },
  icons: { icon: { url: "/assets/images/brand/favicon.png", type: "image/png" } },
};

/** Any URL that matches no page. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className="no-js">
      <body className="cs-body">
        <SiteNavbar />
        <main className="cs-main">
          <NotFoundBody />
        </main>
        <SiteFooter />
        <ContentProtection />
      </body>
    </html>
  );
}

/* ======================================================================
   404 content
   ====================================================================== */

function NotFoundBody() {
  return (
    <>
      <section className="cs-hero">
        <div className="cs-hero__pattern" aria-hidden="true"></div>
        <div className="cs-container">
          <div className="cs-hero__meta">
            <span className="cs-hero__category">Error 404</span>
          </div>
          <h1 className="cs-hero__title">This page doesn&rsquo;t exist.</h1>
          <p className="cs-hero__subtitle">The link may be out of date, or the case study may not be published yet.</p>
        </div>
      </section>
      <section className="cs-section">
        <div className="cs-container">
          <div className="cs-section__head">
            <span className="cs-section__number">01</span>
            <h2 className="cs-section__title">Try one of these</h2>
          </div>
          <div className="cs-callout">
            <h3 className="cs-callout__title">Selected work</h3>
            <ul className="cs-callout__list">
              <li>
                <Link href="/work-karnataka-eprocurement">Karnataka eProcurement System</Link>
              </li>
              <li>
                <Link href="/projects">All projects</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="cs-cta">
        <div className="cs-container">
          <h2 className="cs-cta__title">Looking for something specific?</h2>
          <p className="cs-cta__text">Tell me what you were trying to find and I&rsquo;ll point you at it.</p>
          <div className="cs-cta__actions">
            <a className="vlt-btn vlt-btn--primary" href="./#Contact">
              <span className="vlt-btn__text">Get in touch</span>
            </a>
            {" "}
            <a className="cs-cta__secondary" href="./#Work">View all work</a>
          </div>
        </div>
      </section>
    </>
  );
}
