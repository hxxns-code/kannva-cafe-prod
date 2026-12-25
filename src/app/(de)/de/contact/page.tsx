import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("de", "contact");

export default function Page() {
  return <ContactPage lang="de" />;
}
