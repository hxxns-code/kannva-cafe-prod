import "./globals.css";
import type { Metadata } from "next";
import NotFoundView from "@/components/NotFoundView";
import { SHELL } from "@/content/site";
import { withBasePath } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "Seite nicht gefunden – KannVa",
  description: "Diese Seite gibt es nicht.",
  icons: { icon: [{ url: withBasePath("/favicon.svg"), type: "image/svg+xml" }] },
};

export default function GlobalNotFound() {
  return (
    <html lang="de">
      <body>
        <NotFoundView site={SHELL} />
      </body>
    </html>
  );
}
