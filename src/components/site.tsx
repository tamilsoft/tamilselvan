/**
 * Site-wide settings and the chrome shared by every page except home:
 * contact links, SEO metadata, structured data, navbar and footer.
 */

import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { CurrentYear } from "./client";

// Inline styles set CSS custom properties (style={{ "--uf-n": 3 }}).
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}

/* ======================================================================
   Settings and metadata
   ====================================================================== */

export const SITE_URL = "https://tamilsoft-design.vercel.app";
export const SITE_NAME = "Tamilselvan Madhu — Product Designer";
export const EMAIL = "tamilsoft.design@gmail.com";
export const PHONE = "+91 97866 88777";
export const RESUME_URL =
  "https://drive.google.com/file/d/1F9Jc5IUg8_VVDs41jdkT5pNJJVDG4N_6/view?usp=sharing";
export const LINKEDIN_URL = "https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/";
export const BEHANCE_URL = "https://www.behance.net/tamilselvan5";
export const SHARE_IMAGE = `${SITE_URL}/assets/images/projects/karnataka-eprocurement/cover.jpg`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ef2f2f",
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

/** The same head every page had: canonical, Open Graph and Twitter cards. */
export function pageMetadata({ title, description, path, type = "website" }: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: "Tamilselvan Madhu" }],
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    icons: {
      icon: { url: "/assets/images/brand/favicon.png", type: "image/png" },
      apple: "/assets/images/brand/favicon.png",
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [SHARE_IMAGE],
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tamilselvan Madhu",
  jobTitle: "Senior Product Designer (UI/UX)",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/assets/images/profile/portrait.jpg`,
  email: `mailto:${EMAIL}`,
  knowsAbout: ["Product Design", "UX Research", "Design Systems", "Interaction Design", "Accessibility"],
  sameAs: [BEHANCE_URL],
};

/* ======================================================================
   JsonLd
   ====================================================================== */

/** Structured data for search engines, as a <script type="application/ld+json">. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here once "<" is escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/* ======================================================================
   SiteNavbar
   ====================================================================== */

type NavbarProps = {
  /** Where the back link goes, and what it says. */
  backHref?: string;
  backLabel?: string;
};

/** The slim dark bar on every page except the home page. */
export function SiteNavbar({ backHref = "/", backLabel = "Home" }: NavbarProps) {
  return (
    <header className="cs-navbar">
      <div className="cs-navbar__inner">
        <Link className="cs-navbar__logo" href="/">
          <img decoding="async" width="3000" height="547" src="/assets/images/brand/logo-white.png" alt="Tamilsoft" />
        </Link>{" "}
        <Link className="cs-navbar__back" href={backHref}>
          <svg className="cs-navbar__back-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 8H2M7 3L2 8l5 5" />
          </svg>{" "}
          <span>{backLabel}</span>
        </Link>
      </div>
    </header>
  );
}

/* ======================================================================
   SiteFooter
   ====================================================================== */

const DEFAULT_TAGLINE =
  "Senior Product Designer — scalable B2B, B2C and B2G products across FinTech, Government and AI.";

/** The footer on every page except the home page. */
type FooterProps = { tagline?: string; resumeLabel?: string };

export function SiteFooter({ tagline = DEFAULT_TAGLINE, resumeLabel = "Résumé" }: FooterProps) {
  return (
    <footer className="cs-footer">
      <div className="cs-container">
        <div className="cs-footer__main">
          <div className="cs-footer__brand">
            <img decoding="async" width="3000" height="547" className="cs-footer__logo" src="/assets/images/brand/logo-white.png" alt="Tamilsoft" />
            <p className="cs-footer__tagline">{tagline}</p>
          </div>
          <div className="cs-footer__nav">
            <nav className="cs-footer__col" aria-label="Explore">
              <span className="cs-footer__label">Explore</span> <Link href="/">Home</Link>{" "}
              <Link href="/projects">All projects</Link>{" "}
              <a href={RESUME_URL} target="_blank" rel="noopener">{resumeLabel}</a>
            </nav>
            <nav className="cs-footer__col" aria-label="Connect">
              <span className="cs-footer__label">Connect</span> <a href={`mailto:${EMAIL}`}>Email</a>{" "}
              <a href={BEHANCE_URL} target="_blank" rel="noopener">Behance</a>{" "}
              <a href={LINKEDIN_URL} target="_blank" rel="noopener">LinkedIn</a>
            </nav>
          </div>
        </div>
        <div className="cs-footer__bar">
          <p className="cs-footer__copy">
            &copy; TAMILSOFT <CurrentYear />. All rights reserved.
          </p>
          <a className="cs-footer__totop" href="#top">
            Back to top <span aria-hidden="true">&#8593;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
