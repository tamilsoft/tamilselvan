import "@/app/globals.css";
import { ContentProtection } from "@/components/client";

export { viewport } from "@/components/site";

/** Plain pages (All projects): the case-study chrome without the reading layout. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <body className="cs-body">
        {children}
        <ContentProtection />
      </body>
    </html>
  );
}
