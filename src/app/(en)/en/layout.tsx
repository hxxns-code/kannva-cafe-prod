import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../../globals.css";
import SiteLayout from "@/components/SiteLayout";
import { rootMetadata } from "@/lib/seo";

export const metadata: Metadata = rootMetadata("en");

export default function EnRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteLayout lang="en">{children}</SiteLayout>
      </body>
    </html>
  );
}
