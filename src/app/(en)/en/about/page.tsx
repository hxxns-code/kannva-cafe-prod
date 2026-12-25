import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("en", "about");

export default function Page() {
  return <AboutPage lang="en" />;
}
