import "@/app/globals.css";
import { ContentProtection } from "@/components/client";

export { viewport } from "@/components/site";

/** Home page shell: the theme's fullpage slider, light header over a dark hero. */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="no-js vlt-is--custom-cursor is-light" suppressHydrationWarning>
      <body>
        {children}
        <ContentProtection />
      </body>
    </html>
  );
}
