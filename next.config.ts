/**
 * Tamilsoft portfolio: Next.js 16 + React 19 + TypeScript.
 *
 *   npm run dev | npm run build | npm run lint
 *
 * src/app/        one folder per page (home, projects, case study) + 404 + globals.css
 * src/components/ client.tsx (everything that runs in the browser), site.tsx (shared chrome, SEO)
 * src/lib/        albus.ts (Albus, the design pup, and the slider bridge)
 *
 * Deploy on Vercel with Root Directory = web.
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No AGENTS.md: Next would otherwise write one for AI coding tools on every dev run.
  agentRules: false,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Three root layouts (home, plain pages, case studies) need one shared 404.
    globalNotFound: true,
    agentUpgrade: false,
  },
  // The old site linked to /work-karnataka-eprocurement.html and /projects.html;
  // keep those links working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/work-karnataka-eprocurement.html", destination: "/work-karnataka-eprocurement", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/assets/images/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      { source: "/assets/fonts/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
