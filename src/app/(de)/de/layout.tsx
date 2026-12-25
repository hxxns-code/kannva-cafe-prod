import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../../globals.css";
import SiteLayout from "@/components/SiteLayout";
import { rootMetadata } from "@/lib/seo";

export const metadata: Metadata = rootMetadata("de");

export default function DeRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        <SiteLayout lang="de">{children}</SiteLayout>
      </body>
    </html>
  );
}
