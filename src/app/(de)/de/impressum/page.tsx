import type { Metadata } from "next";
import LegalPage from "@/components/pages/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("de", "impressum");

export default function Page() {
  return <LegalPage lang="de" kind="impressum" />;
}
