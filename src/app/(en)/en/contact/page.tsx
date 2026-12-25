import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("en", "contact");

export default function Page() {
  return <ContactPage lang="en" />;
}
