import "@/app/globals.css";
import { ContentProtection } from "@/components/client";

export { viewport } from "@/components/site";

/** Case-study pages: body.cs-case scopes the long-read layout in the CSS. */
export default function CaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <body className="cs-body cs-case">
        {children}
        <ContentProtection />
      </body>
    </html>
  );
}
