import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { rootMetadata } from "@/lib/seo";

export const metadata: Metadata = rootMetadata("de");

/** Minimal document for the unprefixed redirect helpers (/, /menu, /about, ...). */
export default function RedirectRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
